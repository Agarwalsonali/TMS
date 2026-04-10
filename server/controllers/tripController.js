import Trip from '../models/Trip.js';
import Order from '../models/Order.js';
import Truck from '../models/Truck.js';

// Create Trip
export const createTrip = async (req, res) => {
  try {
    const { truckId, driverId, orders, startLocation, estimatedArrival } = req.body;

    const trip = new Trip({
      truck: truckId,
      driver: driverId,
      orders: orders || [],
      startLocation,
      estimatedArrival,
      status: 'scheduled'
    });

    await trip.save();

    // Update truck status to on_trip
    await Truck.findByIdAndUpdate(truckId, { status: 'on_trip' });

    // Update assigned orders
    if (orders && orders.length > 0) {
      await Order.updateMany(
        { _id: { $in: orders } },
        { assignedTrip: trip._id, status: 'assigned' }
      );
    }

    res.status(201).json({
      message: 'Trip created successfully',
      trip
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Trips
export const getAllTrips = async (req, res) => {
  try {
    const trips = await Trip.find()
      .populate('truck', 'registrationNumber model')
      .populate('driver', 'firstName lastName email phone')
      .populate('orders');

    res.json({ trips });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Trip by ID
export const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id)
      .populate('truck')
      .populate('driver')
      .populate('orders');

    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    res.json({ trip });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Driver's Current Trip
export const getDriverCurrentTrip = async (req, res) => {
  try {
    const trip = await Trip.findOne({
      driver: req.user.userId,
      status: { $in: ['scheduled', 'in_progress'] }
    })
      .populate('truck')
      .populate('orders');

    res.json({ trip });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Trip Status
export const updateTripStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const trip = await Trip.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true }
    );

    if (!trip) {
      return res.status(404).json({ error: 'Trip not found' });
    }

    // Update truck status if trip is completed
    if (status === 'completed') {
      await Truck.findByIdAndUpdate(trip.truck, { status: 'available' });
      await Order.updateMany(
        { _id: { $in: trip.orders } },
        { status: 'delivered' }
      );
    }

    res.json({ message: 'Trip status updated', trip });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Add GPS Tracking Point
export const addGPSTrackingPoint = async (req, res) => {
  try {
    const { latitude, longitude, speed } = req.body;

    const trip = await Trip.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          gpsTrackingPoints: {
            latitude,
            longitude,
            speed,
            timestamp: Date.now()
          }
        }
      },
      { new: true }
    );

    res.json({ message: 'GPS point added', trip });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Trip Details
export const updateTrip = async (req, res) => {
  try {
    const trip = await Trip.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );

    res.json({ message: 'Trip updated', trip });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Complete Trip
export const completeTrip = async (req, res) => {
  try {
    const { endLocation, actualArrival, fuelUsed } = req.body;

    const trip = await Trip.findByIdAndUpdate(
      req.params.id,
      {
        status: 'completed',
        endLocation,
        actualArrival,
        fuelUsed,
        endTime: Date.now(),
        updatedAt: Date.now()
      },
      { new: true }
    );

    if (trip) {
      await Truck.findByIdAndUpdate(trip.truck, { status: 'available' });
      await Order.updateMany(
        { _id: { $in: trip.orders } },
        { status: 'delivered' }
      );
    }

    res.json({ message: 'Trip completed', trip });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
