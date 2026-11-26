import axios from 'axios';
import Cookies from 'js-cookie';

const CORE_BASE = (import.meta.env.VITE_CORE_SERVICE_URL as string) || 'http://localhost:5002';

export const coreApi = axios.create({ baseURL: `${CORE_BASE}/api/v1` });

coreApi.interceptors.request.use((config) => {
  const token = Cookies.get('token');
  if (!token) {
    throw new Error('Authentication required. Please login again.');
  }
  config.headers.Authorization = `Bearer ${token}`;
  return config;
});
