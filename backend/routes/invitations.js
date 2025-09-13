// Add to routes/invitations.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { sendInvitation, acceptInvitation } = require('../controllers/invitationController');

router.post('/send', auth, sendInvitation); // Admin only
router.post('/accept/:token', acceptInvitation); // Public

module.exports = router;
