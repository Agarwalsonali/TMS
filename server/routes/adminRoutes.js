import express from 'express';
import { getDashboardStats, getAllUsers, deactivateUser, activateUser, getFleetPerformanceReport, getDriverPerformanceReport, getTruckMaintenanceReport, getRevenueReport } from '../controllers/adminController.js';
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Admin Routes - All protected with admin/fleet_manager role

// Dashboard
router.get('/dashboard/stats', authMiddleware, roleMiddleware('admin', 'fleet_manager'), getDashboardStats);

// User Management
router.get('/users', authMiddleware, roleMiddleware('admin'), getAllUsers);
router.patch('/users/:id/deactivate', authMiddleware, roleMiddleware('admin'), deactivateUser);
router.patch('/users/:id/activate', authMiddleware, roleMiddleware('admin'), activateUser);

// Reports
router.get('/reports/fleet-performance', authMiddleware, roleMiddleware('admin', 'fleet_manager'), getFleetPerformanceReport);
router.get('/reports/driver-performance', authMiddleware, roleMiddleware('admin', 'fleet_manager'), getDriverPerformanceReport);
router.get('/reports/maintenance', authMiddleware, roleMiddleware('admin', 'fleet_manager'), getTruckMaintenanceReport);
router.get('/reports/revenue', authMiddleware, roleMiddleware('admin', 'fleet_manager'), getRevenueReport);

export default router;
