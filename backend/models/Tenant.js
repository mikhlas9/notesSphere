// models/Tenant.js
const mongoose = require('mongoose');

const TenantSchema = new mongoose.Schema({
  _id: { type: String }, // use string IDs like "acme", "globex"
  name: { type: String, required: true },
  plan: { type: String, enum: ['free', 'pro'], default: 'free' }
});

module.exports = mongoose.model('Tenant', TenantSchema);
