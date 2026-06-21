import api from './api';
export const MembersAPI = {
  list: () => api.get('/members').then(r => r.data),
  create: (data: any) => api.post('/members', data).then(r => r.data),
  update: (id: number, data: any) => api.put(`/members/${id}`, data).then(r => r.data),
  remove: (id: number) => api.delete(`/members/${id}`).then(r => r.data),
};
export const TrainersAPI = {
  list: () => api.get('/trainers').then(r => r.data),
  create: (data: any) => api.post('/trainers', data).then(r => r.data),
  update: (id: number, data: any) => api.put(`/trainers/${id}`, data).then(r => r.data),
  remove: (id: number) => api.delete(`/trainers/${id}`).then(r => r.data),
};
export const PlansAPI = {
  list: () => api.get('/plans').then(r => r.data),
  create: (data: any) => api.post('/plans', data).then(r => r.data),
  update: (id: number, data: any) => api.put(`/plans/${id}`, data).then(r => r.data),
  remove: (id: number) => api.delete(`/plans/${id}`).then(r => r.data),
};
export const AttendanceAPI = {
  checkin: (member_id: number) => api.post('/attendance/checkin', { member_id }).then(r => r.data),
  checkout: (attendance_id: number) => api.post('/attendance/checkout', { attendance_id }).then(r => r.data),
  today: () => api.get('/attendance/today').then(r => r.data),
};
export const PaymentsAPI = {
  list: () => api.get('/payments').then(r => r.data),
  create: (data: any) => api.post('/payments', data).then(r => r.data),
};
export const AnalyticsAPI = {
  overview: () => api.get('/analytics/overview').then(r => r.data),
  revenue: () => api.get('/analytics/revenue').then(r => r.data),
  attendance: () => api.get('/analytics/attendance-trends').then(r => r.data),
  growth: () => api.get('/analytics/member-growth').then(r => r.data),
};
export const NotificationsAPI = {
  list: () => api.get('/notifications').then(r => r.data),
  create: (data: any) => api.post('/notifications', data).then(r => r.data),
  markRead: (id: number) => api.put(`/notifications/${id}/read`).then(r => r.data),
};
