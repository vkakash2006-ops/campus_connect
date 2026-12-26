import api from './api';

export const attendanceService = {
  getRecords: (params) => api.get('/attendance', { params }),
  submit: (payload) => api.post('/attendance', payload),
  getStudentSummary: (studentId) => api.get(`/attendance/student/${studentId}`),
  getReports: (params) => api.get('/attendance/reports', { params }),
};
