import express from 'express';
import { createOrder, getAllOrders, getCustomerOrders, getOrderById, updateOrderStatus, assignOrderToTrip, deleteOrder } from '../controllers/orderController.js';
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create Order
router.post('/', authMiddleware, roleMiddleware('customer'), createOrder);

// Get All Orders (Admin only)
router.get('/', authMiddleware, roleMiddleware('admin', 'fleet_manager'), getAllOrders);

// Get Customer Orders
router.get('/customer/my-orders', authMiddleware, getCustomerOrders);

// Get Order by ID
router.get('/:id', authMiddleware, getOrderById);

// Update Order Status
router.patch('/:id/status', authMiddleware, roleMiddleware('admin', 'fleet_manager'), updateOrderStatus);

// Assign Order to Trip
router.patch('/:id/assign-trip', authMiddleware, roleMiddleware('admin', 'fleet_manager'), assignOrderToTrip);

// Delete Order
router.delete('/:id', authMiddleware, roleMiddleware('admin'), deleteOrder);

export default router;
