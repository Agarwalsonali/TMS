import mongoose from 'mongoose';

const truckSchema = new mongoose.Schema({
  registrationNumber: {
    type: String,
    required: true,
    unique: true
  },
  model: {
    type: String,
    required: true
  },
  manufacturer: {
    type: String,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  capacity: {
    type: Number,
    required: true,
    description: 'Capacity in kg'
  },
  fuelType: {
    type: String,
    enum: ['petrol', 'diesel', 'cng', 'electric'],
    required: true
  },
  mileage: {
    type: Number,
    default: 0,
    description: 'Current mileage in km'
  },
  status: {
    type: String,
    enum: ['available', 'on_trip', 'maintenance', 'inactive'],
    default: 'available'
  },
  currentLocation: {
    latitude: Number,
    longitude: Number,
    updatedAt: Date
  },
  assignedDriver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  maintenanceHistory: [{
    date: Date,
    description: String,
    cost: Number,
    details: String
  }],
  documents: {
    insuranceExpiry: Date,
    pollutionExpiry: Date,
    roadTaxExpiry: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Truck', truckSchema);
