import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({ baseURL: API_BASE });

export const studentAPI = {
  getAll: (params) => api.get('/students', { params }),
  getStats: () => api.get('/students/stats'),
  getOne: (id) => api.get(`/students/${id}`),
  create: (formData) => api.post('/students', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  update: (id, formData) => api.put(`/students/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  delete: (id) => api.delete(`/students/${id}`),
};

export const exportAPI = {
  excel: (params) => `${API_BASE}/export/excel?${new URLSearchParams(params)}`,
  word: (params) => `${API_BASE}/export/word?${new URLSearchParams(params)}`,
};

export const settingsAPI = {
  get: () => api.get('/settings'),
  update: (formData) => api.put('/settings', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
};

export default api;
