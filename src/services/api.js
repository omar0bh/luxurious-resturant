import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout')
};

// Restaurant APIs
export const restaurantAPI = {
  getRestaurants: () => api.get('/restaurants'),
  getRestaurant: (id) => api.get(`/restaurants/${id}`)
};

// Menu APIs
export const menuAPI = {
  getMenus: () => api.get('/menus'),
  getDishes: (filters) => api.get('/dishes', { params: filters }),
  getDish: (id) => api.get(`/dishes/${id}`)
};

// Booking APIs
export const bookingAPI = {
  createBooking: (bookingData) => api.post('/bookings', bookingData),
  getBookings: () => api.get('/bookings'),
  getBooking: (id) => api.get(`/bookings/${id}`),
  updateBooking: (id, data) => api.put(`/bookings/${id}`, data),
  cancelBooking: (id) => api.delete(`/bookings/${id}`)
};

// Order APIs
export const orderAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getOrders: () => api.get('/orders'),
  getOrder: (id) => api.get(`/orders/${id}`)
};

// Admin APIs
export const adminAPI = {
  getDashboardStats: () => api.get('/admin/stats'),
  getBookings: () => api.get('/admin/bookings'),
  updateBooking: (id, data) => api.put(`/admin/bookings/${id}`, data),
  getDishes: () => api.get('/admin/dishes'),
  createDish: (data) => api.post('/admin/dishes', data),
  updateDish: (id, data) => api.put(`/admin/dishes/${id}`, data),
  deleteDish: (id) => api.delete(`/admin/dishes/${id}`)
};

export default api;
