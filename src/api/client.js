import axios from 'axios';

// Centralized Axios instance pointed at the DummyJSON API.
// A request interceptor attaches the JWT (if present) to every call,
// and a response interceptor surfaces a clean error message.
const apiClient = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: { 'Content-Type': 'application/json' },
});

export const TOKEN_KEY = 'ecom_access_token';

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  }
);

export default apiClient;
