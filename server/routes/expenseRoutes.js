import express from 'express';
import { createExpense, getAllExpenses, getDriverExpenses, getTripExpenses, approveExpense, rejectExpense, deleteExpense } from '../controllers/expenseController.js';
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// Create Expense
router.post('/', authMiddleware, roleMiddleware('driver'), createExpense);

// Get All Expenses (Admin only)
router.get('/', authMiddleware, roleMiddleware('admin', 'fleet_manager'), getAllExpenses);

// Get Driver Expenses
router.get('/driver/my-expenses', authMiddleware, roleMiddleware('driver'), getDriverExpenses);

// Get Trip Expenses
router.get('/trip/:tripId', authMiddleware, getTripExpenses);

// Approve Expense
router.patch('/:id/approve', authMiddleware, roleMiddleware('admin', 'fleet_manager'), approveExpense);

// Reject Expense
router.patch('/:id/reject', authMiddleware, roleMiddleware('admin', 'fleet_manager'), rejectExpense);

// Delete Expense
router.delete('/:id', authMiddleware, deleteExpense);

export default router;
