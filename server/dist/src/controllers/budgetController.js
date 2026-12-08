"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.budgetController = void 0;
const budgetService_1 = require("../services/budgetService");
exports.budgetController = {
    async createExpense(req, res) {
        const data = req.body;
        const expense = await budgetService_1.budgetService.createExpense(data);
        res.status(201).json(expense);
    },
    async getExpenses(req, res) {
        const filters = {
            campaignId: req.query.campaignId,
            category: req.query.category,
            page: req.query.page ? parseInt(req.query.page) : undefined,
            limit: req.query.limit ? parseInt(req.query.limit) : undefined,
        };
        const result = await budgetService_1.budgetService.getExpenses(filters);
        res.json(result);
    },
    async getExpenseById(req, res) {
        const { id } = req.params;
        const expense = await budgetService_1.budgetService.getExpenseById(id);
        res.json(expense);
    },
    async updateExpense(req, res) {
        const { id } = req.params;
        const data = req.body;
        const expense = await budgetService_1.budgetService.updateExpense(id, data);
        res.json(expense);
    },
    async deleteExpense(req, res) {
        const { id } = req.params;
        const result = await budgetService_1.budgetService.deleteExpense(id);
        res.json(result);
    },
    async getBudgetSummary(req, res) {
        const campaignId = req.query.campaignId;
        const summary = await budgetService_1.budgetService.getBudgetSummary(campaignId);
        res.json(summary);
    }
};
