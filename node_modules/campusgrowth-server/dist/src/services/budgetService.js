"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.budgetService = void 0;
const database_1 = __importDefault(require("../config/database"));
const errorHandler_1 = require("../middleware/errorHandler");
const utils_1 = require("../utils");
exports.budgetService = {
    async createExpense(data) {
        const campaign = await database_1.default.campaign.findUnique({
            where: { id: data.campaignId }
        });
        if (!campaign) {
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        const expense = await database_1.default.campaignExpense.create({
            data: {
                campaignId: data.campaignId,
                category: data.category,
                description: data.description,
                amount: data.amount,
                expenseDate: new Date(data.expenseDate)
            }
        });
        return expense;
    },
    async getExpenses(filters) {
        const { page = 1, limit = 20, ...where } = filters;
        const skip = (page - 1) * limit;
        const whereClause = {};
        if (filters.campaignId)
            whereClause.campaignId = filters.campaignId;
        if (filters.category)
            whereClause.category = filters.category;
        const [expenses, total] = await Promise.all([
            database_1.default.campaignExpense.findMany({
                where: whereClause,
                orderBy: { expenseDate: 'desc' },
                skip,
                take: limit
            }),
            database_1.default.campaignExpense.count({ where: whereClause })
        ]);
        return {
            expenses,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        };
    },
    async getExpenseById(id) {
        const expense = await database_1.default.campaignExpense.findUnique({
            where: { id },
            include: {
                campaign: {
                    select: {
                        id: true,
                        name: true
                    }
                }
            }
        });
        if (!expense) {
            throw new errorHandler_1.AppError('Expense not found', 404);
        }
        return expense;
    },
    async updateExpense(id, data) {
        const expense = await database_1.default.campaignExpense.update({
            where: { id },
            data: {
                ...data,
                expenseDate: data.expenseDate ? new Date(data.expenseDate) : undefined
            }
        });
        return expense;
    },
    async deleteExpense(id) {
        await database_1.default.campaignExpense.delete({
            where: { id }
        });
        return { message: 'Expense deleted successfully' };
    },
    async getBudgetSummary(campaignId) {
        const campaign = campaignId
            ? await database_1.default.campaign.findUnique({ where: { id: campaignId } })
            : await database_1.default.campaign.findFirst({ where: { status: 'ACTIVE' } });
        if (!campaign) {
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        const expenses = await database_1.default.campaignExpense.findMany({
            where: { campaignId: campaign.id }
        });
        const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
        const remaining = campaign.totalBudget - totalSpent;
        const utilization = (0, utils_1.calculatePercentage)(totalSpent, campaign.totalBudget);
        // Group by category
        const byCategory = expenses.reduce((acc, exp) => {
            acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
            return acc;
        }, {});
        const categoryBreakdown = Object.entries(byCategory).map(([category, amount]) => ({
            category,
            amount,
            percentage: (0, utils_1.calculatePercentage)(amount, totalSpent)
        })).sort((a, b) => b.amount - a.amount);
        // Cost per registration
        const verifiedRegistrations = await database_1.default.registration.count({
            where: { campaignId: campaign.id, status: 'VERIFIED' }
        });
        const costPerRegistration = verifiedRegistrations > 0
            ? totalSpent / verifiedRegistrations
            : 0;
        // Alert levels
        let alert = null;
        if (utilization >= 100) {
            alert = {
                level: 'critical',
                message: `Budget exceeded: ${(0, utils_1.formatCurrency)(totalSpent)} spent of ${(0, utils_1.formatCurrency)(campaign.totalBudget)}`
            };
        }
        else if (utilization >= 80) {
            alert = {
                level: 'warning',
                message: `Budget Alert (${utilization}% used): ${(0, utils_1.formatCurrency)(totalSpent)} spent of ${(0, utils_1.formatCurrency)(campaign.totalBudget)}`
            };
        }
        return {
            campaignId: campaign.id,
            campaignName: campaign.name,
            totalBudget: campaign.totalBudget,
            totalSpent,
            remaining,
            utilization,
            categoryBreakdown,
            costPerRegistration,
            alert
        };
    }
};
