// routes/tenants.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getTenant, upgradeTenant } = require('../controllers/tenantController');

router.get('/:slug', auth, getTenant);
router.post('/:slug/upgrade', auth, upgradeTenant);

module.exports = router;
