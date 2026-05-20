import axios from 'axios';
import {
  getAccessToken,
  removeAccessToken,
  setAccessToken as saveAccessToken,
} from './auth';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000',
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401 &&
      typeof window !== 'undefined' &&
      !window.location.pathname.startsWith('/login')
    ) {
      removeAccessToken();
      window.location.href = '/login';
    }

    return Promise.reject(error);
  },
);

export default api;

export const setAccessToken = saveAccessToken;
export const clearAccessToken = removeAccessToken;
