import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema({
  tripNumber: {
    type: String,
    unique: true,
    required: true
  },
  truck: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Truck',
    required: true
  },
  driver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  orders: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  }],
  startLocation: {
    address: String,
    latitude: Number,
    longitude: Number,
    timestamp: Date
  },
  endLocation: {
    address: String,
    latitude: Number,
    longitude: Number,
    timestamp: Date
  },
  status: {
    type: String,
    enum: ['scheduled', 'in_progress', 'completed', 'cancelled'],
    default: 'scheduled'
  },
  startTime: Date,
  endTime: Date,
  estimatedArrival: Date,
  actualArrival: Date,
  routeDistance: Number,
  routeDuration: Number,
  gpsTrackingPoints: [{
    latitude: Number,
    longitude: Number,
    timestamp: Date,
    speed: Number
  }],
  fuelUsed: Number,
  totalExpense: Number,
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Auto-generate trip number
tripSchema.pre('save', async function(next) {
  if (!this.tripNumber) {
    const count = await this.constructor.countDocuments();
    this.tripNumber = `TRIP-${Date.now()}-${count + 1}`;
  }
  next();
});

export default mongoose.model('Trip', tripSchema);
