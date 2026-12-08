import { Request, Response } from 'express';
import { budgetService } from '../services/budgetService';

export const budgetController = {
  async createExpense(req: Request, res: Response) {
    const data = req.body;
    const expense = await budgetService.createExpense(data);
    res.status(201).json(expense);
  },

  async getExpenses(req: Request, res: Response) {
    const filters = {
      campaignId: req.query.campaignId as string,
      category: req.query.category as string,
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
    };
    const result = await budgetService.getExpenses(filters);
    res.json(result);
  },

  async getExpenseById(req: Request, res: Response) {
    const { id } = req.params;
    const expense = await budgetService.getExpenseById(id);
    res.json(expense);
  },

  async updateExpense(req: Request, res: Response) {
    const { id } = req.params;
    const data = req.body;
    const expense = await budgetService.updateExpense(id, data);
    res.json(expense);
  },

  async deleteExpense(req: Request, res: Response) {
    const { id } = req.params;
    const result = await budgetService.deleteExpense(id);
    res.json(result);
  },

  async getBudgetSummary(req: Request, res: Response) {
    const campaignId = req.query.campaignId as string;
    const summary = await budgetService.getBudgetSummary(campaignId);
    res.json(summary);
  }
};
