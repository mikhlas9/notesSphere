// controllers/authController.js
const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { model } = require('mongoose');

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      tenantId: user.tenantId
    }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.json({
      token,
      user: { email: user.email, role: user.role, tenantId: user.tenantId }
    });
  } catch (err) {
    next(err);
  }
};


module.exports = {login};