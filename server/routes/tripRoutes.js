import express from 'express';
import { createTrip, getAllTrips, getTripById, getDriverCurrentTrip, updateTripStatus, addGPSTrackingPoint, updateTrip, completeTrip } from '../controllers/tripController.js';
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create Trip
router.post('/', authMiddleware, roleMiddleware('admin', 'fleet_manager'), createTrip);

// Get All Trips
router.get('/', authMiddleware, getAllTrips);

// Get Trip by ID
router.get('/:id', authMiddleware, getTripById);

// Get Driver's Current Trip
router.get('/driver/current', authMiddleware, roleMiddleware('driver'), getDriverCurrentTrip);

// Update Trip Status
router.patch('/:id/status', authMiddleware, updateTripStatus);

// Add GPS Tracking Point
router.post('/:id/gps', authMiddleware, roleMiddleware('driver'), addGPSTrackingPoint);

// Update Trip Details
router.patch('/:id', authMiddleware, updateTrip);

// Complete Trip
router.post('/:id/complete', authMiddleware, roleMiddleware('driver', 'admin'), completeTrip);

export default router;
