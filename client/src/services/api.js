import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL
});

// Orders
export const orderService = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getAllOrders: () => api.get('/orders'),
  getOrderById: (id) => api.get(`/orders/${id}`),
  getCustomerOrders: () => api.get('/orders/customer/my-orders'),
  updateOrderStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
  assignOrderToTrip: (id, tripId) => api.patch(`/orders/${id}/assign-trip`, { tripId }),
  deleteOrder: (id) => api.delete(`/orders/${id}`)
};

// Trucks
export const truckService = {
  createTruck: (truckData) => api.post('/trucks', truckData),
  getAllTrucks: () => api.get('/trucks'),
  getAvailableTrucks: () => api.get('/trucks/available'),
  getTruckById: (id) => api.get(`/trucks/${id}`),
  updateTruck: (id, data) => api.patch(`/trucks/${id}`, data),
  updateTruckLocation: (id, location) => api.patch(`/trucks/${id}/location`, location),
  assignDriver: (id, driverId) => api.patch(`/trucks/${id}/assign-driver`, { driverId }),
  deleteTruck: (id) => api.delete(`/trucks/${id}`)
};

// Trips
export const tripService = {
  createTrip: (tripData) => api.post('/trips', tripData),
  getAllTrips: () => api.get('/trips'),
  getTripById: (id) => api.get(`/trips/${id}`),
  getDriverCurrentTrip: () => api.get('/trips/driver/current'),
  updateTripStatus: (id, status) => api.patch(`/trips/${id}/status`, { status }),
  addGPSTrackingPoint: (id, gpsData) => api.post(`/trips/${id}/gps`, gpsData),
  updateTrip: (id, data) => api.patch(`/trips/${id}`, data),
  completeTrip: (id, data) => api.post(`/trips/${id}/complete`, data)
};

// Expenses
export const expenseService = {
  createExpense: (expenseData) => api.post('/expenses', expenseData),
  getAllExpenses: () => api.get('/expenses'),
  getDriverExpenses: () => api.get('/expenses/driver/my-expenses'),
  getTripExpenses: (tripId) => api.get(`/expenses/trip/${tripId}`),
  approveExpense: (id) => api.patch(`/expenses/${id}/approve`),
  rejectExpense: (id, data) => api.patch(`/expenses/${id}/reject`, data),
  deleteExpense: (id) => api.delete(`/expenses/${id}`)
};

// Drivers
export const driverService = {
  getAllDrivers: () => api.get('/drivers'),
  getDriverById: (id) => api.get(`/drivers/${id}`),
  getDriverStats: (id) => api.get(`/drivers/${id}/stats`)
};

// Admin
export const adminService = {
  getDashboardStats: () => api.get('/admin/dashboard/stats'),
  getAllUsers: () => api.get('/admin/users'),
  deactivateUser: (id) => api.patch(`/admin/users/${id}/deactivate`),
  activateUser: (id) => api.patch(`/admin/users/${id}/activate`),
  getFleetPerformanceReport: () => api.get('/admin/reports/fleet-performance'),
  getDriverPerformanceReport: () => api.get('/admin/reports/driver-performance'),
  getTruckMaintenanceReport: () => api.get('/admin/reports/maintenance'),
  getRevenueReport: () => api.get('/admin/reports/revenue')
};

// Users
export const userService = {
  getUserProfile: (id) => api.get(`/users/profile/${id}`),
  updateUserProfile: (id, data) => api.patch(`/users/profile/${id}`, data),
  getUsersByRole: (role) => api.get(`/users/role/${role}`)
};

export default api;
