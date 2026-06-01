import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Products API
export const productService = {
  getAll: (skip = 0, limit = 100) =>
    api.get('/products/', { params: { skip, limit } }),
  getById: (id) => api.get(`/products/${id}`),
  getBySku: (sku) => api.get(`/products/sku/${sku}`),
  create: (data) => api.post('/products/', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
};

// Customers API
export const customerService = {
  getAll: (skip = 0, limit = 100) =>
    api.get('/customers/', { params: { skip, limit } }),
  getById: (id) => api.get(`/customers/${id}`),
  getByEmail: (email) => api.get(`/customers/email/${email}`),
  create: (data) => api.post('/customers/', data),
  update: (id, data) => api.put(`/customers/${id}`, data),
  delete: (id) => api.delete(`/customers/${id}`),
};

// Orders API
export const orderService = {
  getAll: (skip = 0, limit = 100) =>
    api.get('/orders/', { params: { skip, limit } }),
  getById: (id) => api.get(`/orders/${id}`),
  getByCustomerId: (customerId) =>
    api.get(`/orders/customer/${customerId}`),
  create: (data) => api.post('/orders/', data),
  update: (id, data) => api.put(`/orders/${id}`, data),
  delete: (id) => api.delete(`/orders/${id}`),
};

// Inventory API
export const inventoryService = {
  getAll: (skip = 0, limit = 100) =>
    api.get('/inventory/', { params: { skip, limit } }),
  getById: (id) => api.get(`/inventory/${id}`),
  update: (id, data) => api.put(`/inventory/${id}`, data),
};

export default api;
