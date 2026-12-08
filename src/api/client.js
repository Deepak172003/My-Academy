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
  sendEnquiry: (d) => req('POST', '/enquiries', d, 'ok'),
  createOrder: (formData) => req('POST', '/payments/orders', formData, 'createOrder'),
  paymentStatus: (orderId) => req('GET', `/payments/orders/${orderId}`, null, 'paymentStatus', orderId),
  registerTest: (formData) => req('POST', '/scholarship/register', formData, 'ok'),
  about: () => req('GET', '/about', null, 'about'),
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
