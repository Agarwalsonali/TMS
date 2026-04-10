import express from 'express';
import User from '../models/User.js';
import Trip from '../models/Trip.js';
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Get All Drivers
router.get('/', authMiddleware, roleMiddleware('admin', 'fleet_manager'), async (req, res) => {
  try {
    const drivers = await User.find({ role: 'driver' }).select('-password');
    res.json({ drivers });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Driver by ID
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const driver = await User.findById(req.params.id).select('-password');
    if (!driver || driver.role !== 'driver') {
      return res.status(404).json({ error: 'Driver not found' });
    }
    res.json({ driver });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Driver Stats
router.get('/:id/stats', authMiddleware, async (req, res) => {
  try {
    const completedTrips = await Trip.countDocuments({
      driver: req.params.id,
      status: 'completed'
    });

    const ongoingTrips = await Trip.countDocuments({
      driver: req.params.id,
      status: 'in_progress'
    });

    res.json({
      stats: {
        completedTrips,
        ongoingTrips
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
