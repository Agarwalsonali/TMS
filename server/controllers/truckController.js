import Truck from '../models/Truck.js';

// Create Truck
export const createTruck = async (req, res) => {
  try {
    const { registrationNumber, model, manufacturer, year, capacity, fuelType } = req.body;

    const truck = new Truck({
      registrationNumber,
      model,
      manufacturer,
      year,
      capacity,
      fuelType
    });

    await truck.save();

    res.status(201).json({
      message: 'Truck added successfully',
      truck
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Trucks
export const getAllTrucks = async (req, res) => {
  try {
    const trucks = await Truck.find()
      .populate('assignedDriver', 'firstName lastName email phone');

    res.json({ trucks });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Truck by ID
export const getTruckById = async (req, res) => {
  try {
    const truck = await Truck.findById(req.params.id)
      .populate('assignedDriver', 'firstName lastName email phone');

    if (!truck) {
      return res.status(404).json({ error: 'Truck not found' });
    }

    res.json({ truck });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Truck
export const updateTruck = async (req, res) => {
  try {
    const truck = await Truck.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );

    if (!truck) {
      return res.status(404).json({ error: 'Truck not found' });
    }

    res.json({ message: 'Truck updated', truck });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Truck Location (Real-time GPS)
export const updateTruckLocation = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    const truck = await Truck.findByIdAndUpdate(
      req.params.id,
      {
        currentLocation: {
          latitude,
          longitude,
          updatedAt: Date.now()
        }
      },
      { new: true }
    );

    res.json({ message: 'Location updated', truck });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Assign Driver to Truck
export const assignDriver = async (req, res) => {
  try {
    const { driverId } = req.body;

    const truck = await Truck.findByIdAndUpdate(
      req.params.id,
      { assignedDriver: driverId },
      { new: true }
    ).populate('assignedDriver', 'firstName lastName email phone');

    res.json({ message: 'Driver assigned', truck });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Available Trucks
export const getAvailableTrucks = async (req, res) => {
  try {
    const trucks = await Truck.find({ status: 'available' });

    res.json({ trucks });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Truck
export const deleteTruck = async (req, res) => {
  try {
    const truck = await Truck.findByIdAndDelete(req.params.id);

    if (!truck) {
      return res.status(404).json({ error: 'Truck not found' });
    }

    res.json({ message: 'Truck deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
