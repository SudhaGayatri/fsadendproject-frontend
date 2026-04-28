import api from './api'

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
}

export const productService = {
  getAll: (params) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  search: (keyword, params) => api.get('/products/search', { params: { keyword, ...params } }),
  filter: (params) => api.get('/products/filter', { params }),
  getFeatured: () => api.get('/products/featured'),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
  approve: (id) => api.put(`/products/${id}/approve`),
  getMyProducts: (params) => api.get('/products/artisan/my', { params }),
  getAllAdmin: (params) => api.get('/products/admin/all', { params }),
}

export const orderService = {
  place: (data) => api.post('/orders', data),
  getMyOrders: (params) => api.get('/orders', { params }),
  getAllOrders: (params) => api.get('/orders/admin/all', { params }),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, null, { params: { status } }),
}

export const cartService = {
  add: (data) => api.post('/cart', data),
  get: () => api.get('/cart'),
  remove: (id) => api.delete(`/cart/${id}`),
  clear: () => api.delete('/cart/clear'),
}

export const wishlistService = {
  add: (productId) => api.post(`/wishlist/${productId}`),
  get: () => api.get('/wishlist'),
  remove: (id) => api.delete(`/wishlist/${id}`),
}

export const reviewService = {
  add: (data) => api.post('/reviews', data),
  getByProduct: (productId) => api.get(`/reviews/${productId}`),
}

export const campaignService = {
  create: (data) => api.post('/campaigns', data),
  getMy: (params) => api.get('/campaigns', { params }),
  getAll: (params) => api.get('/campaigns/admin/all', { params }),
}

export const adminService = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: (params) => api.get('/admin/users', { params }),
  toggleUser: (id) => api.put(`/admin/users/${id}/toggle`),
}

export const uploadService = {
  uploadImage: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/upload/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
}
