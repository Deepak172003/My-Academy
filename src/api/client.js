import { mock } from './mock.js';
const BASE = import.meta.env.VITE_API_URL || '/api';
const MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

async function req(method, path, body, mockKey, mockArg) {
  if (MOCK) { await new Promise((r) => setTimeout(r, 250)); return mock[mockKey](mockArg ?? body); }
  const token = localStorage.getItem('token');
  const isForm = body instanceof FormData;
  const res = await fetch(BASE + path, {
    method,
    headers: { ...(body && !isForm ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: isForm ? body : body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || res.statusText);
  return res.json();
}

// One function per endpoint: the only file the backend team needs to look at.
export const api = {
  courses: () => req('GET', '/courses', null, 'courses'),
  results: () => req('GET', '/results', null, 'results'),
  banners: () => req('GET', '/banners', null, 'banners'),
  homeStats: () => req('GET', '/home/stats', null, 'homeStats'),
  categories: () => req('GET', '/categories', null, 'categories'),
  highlights: () => req('GET', '/home/highlights', null, 'highlights'),
  centres: () => req('GET', '/centres', null, 'centres'),
  resources: () => req('GET', '/resources', null, 'resources'),
  testimonials: () => req('GET', '/testimonials', null, 'testimonials'),
  youtube: () => req('GET', '/youtube-channels', null, 'youtube'),
  resultsAnalysis: () => req('GET', '/results/analysis', null, 'resultsAnalysis'),
  successStories: () => req('GET', '/results/stories', null, 'successStories'),
  news: () => req('GET', '/news', null, 'news'),
  sendEnquiry: (d) => req('POST', '/enquiries', d, 'enquiry'),
  createOrder: (formData) => req('POST', '/payments/orders', formData, 'createOrder'),
  paymentStatus: (orderId) => req('GET', `/payments/orders/${orderId}`, null, 'paymentStatus', orderId),
  registerTest: (formData) => req('POST', '/scholarship/register', formData, 'registerTest'),
  about: () => req('GET', '/about', null, 'about'),
  examDates: () => req('GET', '/exam-alerts', null, 'examDates'),
  subscribe: (d) => req('POST', '/subscribe', d, 'ok'),
  payInstalment: (d) => req('POST', '/student/fees/pay', d, 'payInstalment'),
  adminDashboard: () => req('GET', '/admin/dashboard', null, 'adminDashboard'),
  adminStudents: () => req('GET', '/admin/students', null, 'adminStudents'),
  addStudent: (d) => req('POST', '/admin/students', d, 'addStudent'),
  updateStudent: (d) => req('PATCH', `/admin/students/${d.id}`, d, 'updateStudent'),
  deleteStudent: (id) => req('DELETE', `/admin/students/${id}`, null, 'deleteStudent', id),
  adminEnrollments: () => req('GET', '/admin/enrollments', null, 'adminEnrollments'),
  addEnrollment: (d) => req('POST', '/admin/enrollments', d, 'addEnrollment'),
  adminFaculty: () => req('GET', '/admin/faculty', null, 'adminFaculty'),
  addFaculty: (d) => req('POST', '/admin/faculty', d, 'addFaculty'),
  assignBatches: (d) => req('POST', `/admin/faculty/${d.id}/batches`, d, 'assignBatches'),
  adminBatches: () => req('GET', '/admin/batches', null, 'adminBatches'),
  addBatch: (d) => req('POST', '/admin/batches', d, 'addBatch'),
  adminFees: () => req('GET', '/admin/fees', null, 'adminFees'),
  adminEnquiries: () => req('GET', '/admin/enquiries', null, 'adminEnquiries'),
  setEnquiryStatus: (d) => req('PATCH', `/admin/enquiries/${d.id}`, d, 'setEnquiryStatus'),
  addNews: (d) => req('POST', '/admin/news', d, 'addNews'),
  deleteNews: (id) => req('DELETE', `/admin/news/${id}`, null, 'deleteNews', id),
  apply: (formData) => req('POST', '/applications', formData, 'ok'),
  login: (d) => req('POST', '/auth/login', d, 'login'),
  dashboard: () => req('GET', '/student/dashboard', null, 'dashboard'),
  notifications: () => req('GET', '/student/notifications', null, 'notifications'),
  tests: () => req('GET', '/student/tests', null, 'tests'),
  materials: () => req('GET', '/student/materials', null, 'materials'),
  performance: () => req('GET', '/student/performance', null, 'performance'),
  account: () => req('GET', '/student/account', null, 'account'),
  adminStats: () => req('GET', '/admin/stats', null, 'adminStats'),
};
