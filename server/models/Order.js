import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  orderNumber: {
    type: String,
    unique: true,
    required: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  pickupLocation: {
    address: String,
    latitude: Number,
    longitude: Number,
    contactPerson: String,
    phone: String
  },
  deliveryLocation: {
    address: String,
    latitude: Number,
    longitude: Number,
    contactPerson: String,
    phone: String
  },
  goodsDetails: {
    description: String,
    weight: Number,
    dimensions: {
      length: Number,
      width: Number,
      height: Number
    },
    pieces: Number,
    specialHandling: [String]
  },
  estimatedDeliveryDate: Date,
  status: {
    type: String,
    enum: ['pending', 'assigned', 'in_transit', 'delivered', 'cancelled'],
    default: 'pending'
  },
  assignedTrip: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trip'
  },
  cost: {
    baseAmount: Number,
    tax: Number,
    discount: Number,
    totalAmount: Number
  },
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

// Auto-generate order number
orderSchema.pre('save', async function(next) {
  if (!this.orderNumber) {
    const count = await this.constructor.countDocuments();
    this.orderNumber = `ORD-${Date.now()}-${count + 1}`;
  }
  next();
});

export default mongoose.model('Order', orderSchema);
