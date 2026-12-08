import { z } from 'zod';

export const createExpenseSchema = z.object({
  campaignId: z.string().min(1, 'Campaign is required'),
  category: z.string().min(1, 'Category is required'),
  description: z.string().min(1, 'Description is required'),
  amount: z.number().min(0, 'Amount must be positive'),
  expenseDate: z.string().or(z.date()),
});

export const updateExpenseSchema = z.object({
  category: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  amount: z.number().min(0).optional(),
  expenseDate: z.string().or(z.date()).optional(),
});
