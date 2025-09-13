// Add to models/Invitation.js
const mongoose = require('mongoose');

const InvitationSchema = new mongoose.Schema({
  email: { type: String, required: true },
  tenantId: { type: String, required: true },
  role: { type: String, enum: ['admin', 'member'], default: 'member' },
  token: { type: String, required: true, unique: true },
  invitedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  expiresAt: { type: Date, default: Date.now, expires: 604800 }, // 7 days
  used: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Invitation', InvitationSchema);
