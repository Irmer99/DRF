import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User API calls
export const getProducts = () => api.get('/learn/api/products/');
export const getProduct = (id) => api.get(`/learn/api/products/${id}`);
export default api;