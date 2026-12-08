import { Router } from 'express';
import { budgetController } from '../controllers/budgetController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createExpenseSchema, updateExpenseSchema } from '../validators/budgetValidator';

const router = Router();

router.post('/expenses', authenticate, authorize('ADMIN'), validate(createExpenseSchema), budgetController.createExpense);
router.get('/expenses', authenticate, authorize('ADMIN'), budgetController.getExpenses);
router.get('/expenses/:id', authenticate, authorize('ADMIN'), budgetController.getExpenseById);
router.get('/summary', authenticate, authorize('ADMIN'), budgetController.getBudgetSummary);
router.patch('/expenses/:id', authenticate, authorize('ADMIN'), validate(updateExpenseSchema), budgetController.updateExpense);
router.delete('/expenses/:id', authenticate, authorize('ADMIN'), budgetController.deleteExpense);

export default router;
