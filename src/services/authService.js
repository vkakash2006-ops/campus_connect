import api from './api';

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  registerStudent: (payload) => api.post('/auth/register', payload),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (payload) => api.post('/auth/reset-password', payload),
  getProfile: () => api.get('/auth/me'),
};
