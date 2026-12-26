import api from './api';

export const complaintService = {
  getAll: (params) => api.get('/complaints', { params }),
  create: (payload) => api.post('/complaints', payload),
  updateStatus: (id, payload) => api.patch(`/complaints/${id}`, payload),
  assign: (id, assignee) => api.patch(`/complaints/${id}/assign`, { assignee }),
};
