// Add to controllers/invitationController.js
const Invitation = require('../models/invitation');
const User = require('../models/User');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

const sendInvitation = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only admins can send invitations' });
    }
    
    const { email, role = 'member' } = req.body;
    if (!email) return res.status(400).json({ message: 'Email is required' });

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const token = crypto.randomBytes(32).toString('hex');
    
    const invitation = await Invitation.create({
      email,
      tenantId: req.user.tenantId,
      role,
      token,
      invitedBy: req.user.id
    });

    // In production, send email here
    res.json({ 
      message: 'Invitation sent', 
      invitationLink: `/accept-invitation/${token}` 
    });
  } catch (err) { next(err); }
};

const acceptInvitation = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password) return res.status(400).json({ message: 'Password is required' });

    const invitation = await Invitation.findOne({ token, used: false });
    if (!invitation) {
      return res.status(404).json({ message: 'Invalid or expired invitation' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    
    await User.create({
      email: invitation.email,
      passwordHash,
      role: invitation.role,
      tenantId: invitation.tenantId
    });

    invitation.used = true;
    await invitation.save();

    res.json({ message: 'Account created successfully' });
  } catch (err) { next(err); }
};

module.exports = { sendInvitation, acceptInvitation };
