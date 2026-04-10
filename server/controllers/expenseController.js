import Expense from '../models/Expense.js';

// Create Expense
export const createExpense = async (req, res) => {
  try {
    const { tripId, expenseType, amount, description, location } = req.body;

    const expense = new Expense({
      trip: tripId,
      driver: req.user.userId,
      expenseType,
      amount,
      description,
      location,
      timestamp: Date.now()
    });

    await expense.save();

    res.status(201).json({
      message: 'Expense recorded successfully',
      expense
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Expenses
export const getAllExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find()
      .populate('trip')
      .populate('driver', 'firstName lastName email')
      .populate('approvedBy', 'firstName lastName');

    res.json({ expenses });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Driver Expenses
export const getDriverExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ driver: req.user.userId })
      .populate('trip');

    res.json({ expenses });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Trip Expenses
export const getTripExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ trip: req.params.tripId })
      .populate('driver', 'firstName lastName email');

    res.json({ expenses });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Approve Expense
export const approveExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      {
        approved: true,
        approvedBy: req.user.userId,
        approvalDate: Date.now()
      },
      { new: true }
    );

    res.json({ message: 'Expense approved', expense });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Reject Expense
export const rejectExpense = async (req, res) => {
  try {
    const { rejectReason } = req.body;

    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      {
        approved: false,
        rejectReason
      },
      { new: true }
    );

    res.json({ message: 'Expense rejected', expense });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Expense
export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);

    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    res.json({ message: 'Expense deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
