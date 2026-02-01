import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests when available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API functions
export const apiClient = {
  // Public endpoints
  getApprovedTestimonials: () => api.get('/testimonials/approved').then(res => res.data),
  addTestimonial: (data) => api.post('/testimonials', data).then(res => res.data),
  
  getImages: () => api.get('/gallery').then(res => res.data),
  getImagesByService: (serviceType) => api.get(`/gallery/${serviceType}`).then(res => res.data),
  
  submitEstimate: (data) => api.post('/estimates', data).then(res => res.data),
  
  getAboutSection: () => api.get('/about').then(res => res.data),
  
  getAllContent: () => api.get('/content').then(res => res.data),

  // Admin endpoints
  verifyAdmin: () => api.get('/admin/verify').then(res => res.data),
  
  getAllTestimonials: () => api.get('/admin/testimonials').then(res => res.data),
  approveTestimonial: (id) => api.put(`/admin/testimonials/${id}/approve`).then(res => res.data),
  deleteTestimonial: (id) => api.delete(`/admin/testimonials/${id}`).then(res => res.data),
  
  uploadGalleryImages: (formData) => {
    return api.post('/admin/gallery', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    }).then(res => res.data);
  },
  deleteGalleryImage: (id) => api.delete(`/admin/gallery/${id}`).then(res => res.data),
  
  getAllEstimates: () => api.get('/admin/estimates').then(res => res.data),
  getPendingEstimates: () => api.get('/admin/estimates/pending').then(res => res.data),
  markEstimateProcessed: (id) => api.put(`/admin/estimates/${id}/process`).then(res => res.data),
  deleteEstimateRequest: (id) => api.delete(`/admin/estimates/${id}`).then(res => res.data),
  
  updateContent: (id, data) => api.put(`/admin/content/${id}`, data).then(res => res.data),
  updateAboutSection: (data) => api.put('/admin/about', data).then(res => res.data),
};

export default api;
