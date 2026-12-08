import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { formatCurrency, calculatePercentage } from '../utils';

export const budgetService = {
  async createExpense(data: {
    campaignId: string;
    category: string;
    description: string;
    amount: number;
    expenseDate: Date | string;
  }) {
    const campaign = await prisma.campaign.findUnique({
      where: { id: data.campaignId }
    });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    const expense = await prisma.campaignExpense.create({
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

  async getExpenses(filters: {
    campaignId?: string;
    category?: string;
    page?: number;
    limit?: number;
  }) {
    const { page = 1, limit = 20, ...where } = filters;
    const skip = (page - 1) * limit;

    const whereClause: any = {};
    if (filters.campaignId) whereClause.campaignId = filters.campaignId;
    if (filters.category) whereClause.category = filters.category;

    const [expenses, total] = await Promise.all([
      prisma.campaignExpense.findMany({
        where: whereClause,
        orderBy: { expenseDate: 'desc' },
        skip,
        take: limit
      }),
      prisma.campaignExpense.count({ where: whereClause })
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

  async getExpenseById(id: string) {
    const expense = await prisma.campaignExpense.findUnique({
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
      throw new AppError('Expense not found', 404);
    }

    return expense;
  },

  async updateExpense(id: string, data: {
    category?: string;
    description?: string;
    amount?: number;
    expenseDate?: Date | string;
  }) {
    const expense = await prisma.campaignExpense.update({
      where: { id },
      data: {
        ...data,
        expenseDate: data.expenseDate ? new Date(data.expenseDate) : undefined
      }
    });

    return expense;
  },

  async deleteExpense(id: string) {
    await prisma.campaignExpense.delete({
      where: { id }
    });

    return { message: 'Expense deleted successfully' };
  },

  async getBudgetSummary(campaignId?: string) {
    const campaign = campaignId
      ? await prisma.campaign.findUnique({ where: { id: campaignId } })
      : await prisma.campaign.findFirst({ where: { status: 'ACTIVE' } });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    const expenses = await prisma.campaignExpense.findMany({
      where: { campaignId: campaign.id }
    });

    const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const remaining = campaign.totalBudget - totalSpent;
    const utilization = calculatePercentage(totalSpent, campaign.totalBudget);

    // Group by category
    const byCategory = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {} as Record<string, number>);

    const categoryBreakdown = Object.entries(byCategory).map(([category, amount]) => ({
      category,
      amount,
      percentage: calculatePercentage(amount, totalSpent)
    })).sort((a, b) => b.amount - a.amount);

    // Cost per registration
    const verifiedRegistrations = await prisma.registration.count({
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
        message: `Budget exceeded: ${formatCurrency(totalSpent)} spent of ${formatCurrency(campaign.totalBudget)}`
      };
    } else if (utilization >= 80) {
      alert = {
        level: 'warning',
        message: `Budget Alert (${utilization}% used): ${formatCurrency(totalSpent)} spent of ${formatCurrency(campaign.totalBudget)}`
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
