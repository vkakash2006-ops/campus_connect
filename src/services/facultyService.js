import api from './api';

export const facultyService = {
  getAll: (params) => api.get('/faculty', { params }),
  getById: (id) => api.get(`/faculty/${id}`),
  create: (payload) => api.post('/faculty', payload),
  update: (id, payload) => api.put(`/faculty/${id}`, payload),
  remove: (id) => api.delete(`/faculty/${id}`),
};
