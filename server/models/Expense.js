import mongoose from 'mongoose';

const expenseSchema = new mongoose.Schema({
  trip: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trip',
    required: true
  },
  driver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  expenseType: {
    type: String,
    enum: ['fuel', 'toll', 'food', 'maintenance', 'accommodation', 'other'],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  description: String,
  receipt: {
    type: String,
    default: null
  },
  location: String,
  timestamp: {
    type: Date,
    default: Date.now
  },
  approved: {
    type: Boolean,
    default: false
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  approvalDate: Date,
  rejectReason: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Expense', expenseSchema);
