import Order from '../models/Order.js';
import Trip from '../models/Trip.js';

// Create Order
export const createOrder = async (req, res) => {
  try {
    const { pickupLocation, deliveryLocation, goodsDetails, estimatedDeliveryDate } = req.body;

    const order = new Order({
      customer: req.user.userId,
      pickupLocation,
      deliveryLocation,
      goodsDetails,
      estimatedDeliveryDate
    });

    await order.save();

    res.status(201).json({
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Orders
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('customer', 'firstName lastName email phone')
      .populate('assignedTrip');

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Order by ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer')
      .populate('assignedTrip');

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Customer Orders
export const getCustomerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user.userId })
      .populate('assignedTrip');

    res.json({ orders });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Order Status
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ message: 'Order updated', order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Assign Order to Trip
export const assignOrderToTrip = async (req, res) => {
  try {
    const { tripId } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { assignedTrip: tripId, status: 'assigned' },
      { new: true }
    );

    res.json({ message: 'Order assigned to trip', order });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Order
export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
