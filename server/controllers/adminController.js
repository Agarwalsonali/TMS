import User from '../models/User.js';
import Truck from '../models/Truck.js';
import Order from '../models/Order.js';
import Trip from '../models/Trip.js';
import Expense from '../models/Expense.js';

// Get Dashboard Stats
export const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTrucks = await Truck.countDocuments();
    const totalOrders = await Order.countDocuments();
    const completedTrips = await Trip.countDocuments({ status: 'completed' });
    const totalExpenses = await Expense.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const activeTrips = await Trip.countDocuments({ status: 'in_progress' });
    const pendingOrders = await Order.countDocuments({ status: 'pending' });

    res.json({
      stats: {
        totalUsers,
        totalTrucks,
        totalOrders,
        completedTrips,
        totalExpenses: totalExpenses[0]?.total || 0,
        activeTrips,
        pendingOrders
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');

    res.json({ users });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Deactivate User
export const deactivateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    res.json({ message: 'User deactivated', user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Activate User
export const activateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: true },
      { new: true }
    );

    res.json({ message: 'User activated', user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Fleet Performance Report
export const getFleetPerformanceReport = async (req, res) => {
  try {
    const trips = await Trip.find({ status: 'completed' })
      .populate('truck', 'registrationNumber model')
      .populate('driver', 'firstName lastName');

    const report = trips.map(trip => ({
      tripNumber: trip.tripNumber,
      truck: trip.truck,
      driver: trip.driver,
      distance: trip.routeDistance,
      duration: trip.routeDuration,
      fuelUsed: trip.fuelUsed,
      expense: trip.totalExpense
    }));

    res.json({ report });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Driver Performance Report
export const getDriverPerformanceReport = async (req, res) => {
  try {
    const drivers = await User.find({ role: 'driver' });

    const report = await Promise.all(drivers.map(async (driver) => {
      const completedTrips = await Trip.countDocuments({
        driver: driver._id,
        status: 'completed'
      });

      const expenses = await Expense.aggregate([
        { $match: { driver: driver._id } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]);

      return {
        driver: {
          id: driver._id,
          name: `${driver.firstName} ${driver.lastName}`,
          email: driver.email
        },
        completedTrips,
        totalExpenses: expenses[0]?.total || 0
      };
    }));

    res.json({ report });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Truck Maintenance Report
export const getTruckMaintenanceReport = async (req, res) => {
  try {
    const trucks = await Truck.find();

    const report = trucks.map(truck => ({
      registrationNumber: truck.registrationNumber,
      model: truck.model,
      mileage: truck.mileage,
      status: truck.status,
      lastMaintenance: truck.maintenanceHistory[truck.maintenanceHistory.length - 1],
      documents: {
        insuranceExpiry: truck.documents.insuranceExpiry,
        pollutionExpiry: truck.documents.pollutionExpiry,
        roadTaxExpiry: truck.documents.roadTaxExpiry
      }
    }));

    res.json({ report });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Revenue Report
export const getRevenueReport = async (req, res) => {
  try {
    const revenue = await Order.aggregate([
      { $group: { _id: null, total: { $sum: '$cost.totalAmount' } } }
    ]);

    const expenses = await Expense.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);

    const profit = (revenue[0]?.total || 0) - (expenses[0]?.total || 0);

    res.json({
      report: {
        totalRevenue: revenue[0]?.total || 0,
        totalExpenses: expenses[0]?.total || 0,
        profit
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
