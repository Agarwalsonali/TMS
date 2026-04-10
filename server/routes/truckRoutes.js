import express from 'express';
import { createTruck, getAllTrucks, getAvailableTrucks, getTruckById, updateTruck, updateTruckLocation, assignDriver, deleteTruck } from '../controllers/truckController.js';
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create Truck
router.post('/', authMiddleware, roleMiddleware('admin', 'fleet_manager'), createTruck);

// Get All Trucks
router.get('/', authMiddleware, getAllTrucks);

// Get Available Trucks
router.get('/available', authMiddleware, getAvailableTrucks);

// Get Truck by ID
router.get('/:id', authMiddleware, getTruckById);

// Update Truck
router.patch('/:id', authMiddleware, roleMiddleware('admin', 'fleet_manager'), updateTruck);

// Update Truck Location (Real-time GPS)
router.patch('/:id/location', authMiddleware, updateTruckLocation);

// Assign Driver
router.patch('/:id/assign-driver', authMiddleware, roleMiddleware('admin', 'fleet_manager'), assignDriver);

// Delete Truck
router.delete('/:id', authMiddleware, roleMiddleware('admin'), deleteTruck);

export default router;
