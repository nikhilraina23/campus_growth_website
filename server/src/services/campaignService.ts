import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

export const campaignService = {
  async createCampaign(data: {
    name: string;
    description?: string;
    targetRegistrations: number;
    totalBudget: number;
    startDate: Date | string;
    endDate: Date | string;
    workshopDetails?: string;
    enforceCapacity?: boolean;
  }) {
    // If creating an active campaign, deactivate existing ones
    if (data.enforceCapacity !== false) {
      await prisma.campaign.updateMany({
        where: { status: 'ACTIVE' },
        data: { status: 'COMPLETED' }
      });
    }

    const campaign = await prisma.campaign.create({
      data: {
        name: data.name,
        description: data.description,
        targetRegistrations: data.targetRegistrations,
        totalBudget: data.totalBudget,
        startDate: new Date(data.startDate),
        endDate: new Date(data.endDate),
        workshopDetails: data.workshopDetails,
        enforceCapacity: data.enforceCapacity ?? true,
        status: 'UPCOMING'
      }
    });

    return campaign;
  },

  async getCampaigns(filters: {
    status?: string;
    page?: number;
    limit?: number;
  }) {
    const { page = 1, limit = 20, ...where } = filters;
    const skip = (page - 1) * limit;

    const whereClause: any = {};
    if (filters.status) whereClause.status = filters.status;

    const [campaigns, total] = await Promise.all([
      prisma.campaign.findMany({
        where: whereClause,
        include: {
          _count: {
            select: {
              registrations: true
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      prisma.campaign.count({ where: whereClause })
    ]);

    return {
      campaigns,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  },

  async getCampaignById(id: string) {
    const campaign = await prisma.campaign.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            registrations: true,
            referralVisits: true
          }
        }
      }
    });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    return campaign;
  },

  async updateCampaign(id: string, data: {
    name?: string;
    description?: string;
    targetRegistrations?: number;
    totalBudget?: number;
    startDate?: Date | string;
    endDate?: Date | string;
    status?: 'UPCOMING' | 'ACTIVE' | 'PAUSED' | 'COMPLETED';
    workshopDetails?: string;
    enforceCapacity?: boolean;
  }) {
    // If setting to active, deactivate other active campaigns
    if (data.status === 'ACTIVE') {
      await prisma.campaign.updateMany({
        where: { status: 'ACTIVE', id: { not: id } },
        data: { status: 'COMPLETED' }
      });
    }

    const campaign = await prisma.campaign.update({
      where: { id },
      data: {
        ...data,
        startDate: data.startDate ? new Date(data.startDate) : undefined,
        endDate: data.endDate ? new Date(data.endDate) : undefined
      }
    });

    return campaign;
  },

  async deleteCampaign(id: string) {
    const campaign = await prisma.campaign.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            registrations: true
          }
        }
      }
    });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    if (campaign._count.registrations > 0) {
      throw new AppError('Cannot delete campaign with existing registrations', 400);
    }

    await prisma.campaign.delete({
      where: { id }
    });

    return { message: 'Campaign deleted successfully' };
  },

  async getActiveCampaign() {
    const campaign = await prisma.campaign.findFirst({
      where: { status: 'ACTIVE' },
      orderBy: { createdAt: 'desc' }
    });

    return campaign;
  },

  async getCampaignAnalytics(campaignId: string) {
    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId }
    });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    const [totalRegistrations, verifiedRegistrations, uniqueClicks] = await Promise.all([
      prisma.registration.count({
        where: { campaignId }
      }),
      prisma.registration.count({
        where: { campaignId, status: 'VERIFIED' }
      }),
      prisma.referralVisit.groupBy({
        by: ['visitorIdentifier'],
        where: { campaignId, eventType: 'CLICK' }
      })
    ]);

    const progress = campaign.targetRegistrations > 0
      ? Math.round((verifiedRegistrations / campaign.targetRegistrations) * 100)
      : 0;

    const remaining = Math.max(0, campaign.targetRegistrations - verifiedRegistrations);

    return {
      campaignId,
      campaignName: campaign.name,
      targetRegistrations: campaign.targetRegistrations,
      totalRegistrations,
      verifiedRegistrations,
      remaining,
      progress,
      uniqueVisitors: uniqueClicks.length,
      conversionRate: uniqueClicks.length > 0
        ? Math.round((verifiedRegistrations / uniqueClicks.length) * 100)
        : 0,
      startDate: campaign.startDate,
      endDate: campaign.endDate,
      status: campaign.status
    };
  }
};
