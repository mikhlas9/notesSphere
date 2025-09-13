import { API_BASE_URL, ENDPOINTS } from './constants';
import { getAuthToken, logout } from './auth';

async function apiCall(endpoint, options = {}) {
  const token = getAuthToken();
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  
  if (response.status === 401) {
    logout();
    throw new Error('Session expired. Please login again.');
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'API call failed');
  }

  return data;
}

export const api = {
  // Notes API
  getNotes: () => apiCall(ENDPOINTS.NOTES),
  
  createNote: (noteData) => apiCall(ENDPOINTS.NOTES, {
    method: 'POST',
    body: JSON.stringify(noteData),
  }),
  
  updateNote: (id, noteData) => apiCall(`${ENDPOINTS.NOTES}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(noteData),
  }),
  
  deleteNote: (id) => apiCall(`${ENDPOINTS.NOTES}/${id}`, {
    method: 'DELETE',
  }),

  // Tenant API
  getTenant: (tenantId) => apiCall(ENDPOINTS.TENANT(tenantId)),
  
  upgradeTenant: (tenant) => apiCall(ENDPOINTS.UPGRADE(tenant), {
    method: 'POST',
  }),

  // Invitations API
  sendInvitation: (inviteData) => apiCall(ENDPOINTS.INVITE, {
    method: 'POST',
    body: JSON.stringify(inviteData),
  }),

  acceptInvitation: (token, password) => apiCall(ENDPOINTS.ACCEPT_INVITE(token), {
    method: 'POST',
    body: JSON.stringify({ password }),
  }),

  // Health check
  health: () => apiCall('/health'),
};
