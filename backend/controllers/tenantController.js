// controllers/tenantController.js
const Tenant = require('../models/Tenant');

const getTenant = async (req, res, next) => {
  try {
    const slug = req.params.slug;
    
    // Ensure user can only access their own tenant data
    if (req.user.tenantId !== slug) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const tenant = await Tenant.findById(slug);
    if (!tenant) return res.status(404).json({ message: 'Tenant not found' });

    res.json(tenant);
  } catch (err) { next(err); }
};

const upgradeTenant = async (req, res, next) => {
  try {
    const slug = req.params.slug;
    if (req.user.role !== 'admin' || req.user.tenantId !== slug) {
      return res.status(403).json({ message: 'Forbidden: only tenant admin can upgrade' });
    }

    const tenant = await Tenant.findById(slug);
    if (!tenant) return res.status(404).json({ message: 'Tenant not found' });

    tenant.plan = 'pro';
    await tenant.save();
    res.json({ message: 'Tenant upgraded to pro', tenant });
  } catch (err) { next(err); }
};

module.exports = { getTenant, upgradeTenant };
