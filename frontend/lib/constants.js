export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const ENDPOINTS = {
  LOGIN: '/auth/login',
  NOTES: '/notes',
  TENANT: (tenant) => `/tenants/${tenant}`,
  UPGRADE: (tenant) => `/tenants/${tenant}/upgrade`,
  INVITE: '/invitations/send',
  ACCEPT_INVITE: (token) => `/invitations/accept/${token}`,
  HEALTH: '/health'
};

export const ROLES = {
  ADMIN: 'admin',
  MEMBER: 'member'
};

export const PLANS = {
  FREE: 'free',
  PRO: 'pro'
};

export const TEST_ACCOUNTS = [
  { email: 'admin@acme.test', password: 'password', tenant: 'acme', role: 'admin' },
  { email: 'user@acme.test', password: 'password', tenant: 'acme', role: 'member' },
  { email: 'admin@globex.test', password: 'password', tenant: 'globex', role: 'admin' },
  { email: 'user@globex.test', password: 'password', tenant: 'globex', role: 'member' }
];
