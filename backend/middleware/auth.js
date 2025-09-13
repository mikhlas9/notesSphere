// middleware/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async function (req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authorization header missing' });
    }
    const token = authHeader.split(' ')[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // Fetch fresh user (so role/tenant always current)
    const user = await User.findById(payload.userId);
    if (!user) return res.status(401).json({ message: 'Invalid token (user not found)' });

    // attach a concise user object for controllers
    req.user = {
      id: user._id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId
    };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token invalid or expired', error: err.message });
  }
};
