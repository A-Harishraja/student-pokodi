import axios from 'axios';
import { useAuthStore } from '@/store/useAuthStore';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://srm-backend.onrender.com/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token && token !== 'guest-token') {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─── Auth ───────────────────────────────────────────────────
export const loginUser = (email, password) =>
  api.post('/auth/login', { email, password });

export const signupUser = (name, email, password, regNo) =>
  api.post('/auth/signup', { name, email, password, regNo });

// ─── Marks ──────────────────────────────────────────────────
export const fetchMarks = () => api.get('/marks');

// ─── Attendance ─────────────────────────────────────────────
export const fetchAttendance = () => api.get('/attendance');

// ─── Calendar / Holidays ────────────────────────────────────
export const fetchHolidays = () => api.get('/calendar/holidays');

export default api;
