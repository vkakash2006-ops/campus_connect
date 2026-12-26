import api from './api';

export const eventService = {
  getAll: (params) => api.get('/events', { params }),
  create: (payload) => api.post('/events', payload),
  update: (id, payload) => api.put(`/events/${id}`, payload),
  remove: (id) => api.delete(`/events/${id}`),
  register: (id) => api.post(`/events/${id}/register`),
};
