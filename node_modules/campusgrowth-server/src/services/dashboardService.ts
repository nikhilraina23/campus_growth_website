import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { calculatePercentage, formatCurrency } from '../utils';

export const dashboardService = {
  async getOverview(campaignId?: string) {
    const campaign = campaignId
      ? await prisma.campaign.findUnique({ where: { id: campaignId } })
      : await prisma.campaign.findFirst({ where: { status: 'ACTIVE' } });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    const [
      totalRegistrations,
      verifiedRegistrations,
      activeAmbassadors,
      totalColleges,
      totalClicks,
      uniqueVisitors,
      totalExpenses
    ] = await Promise.all([
      prisma.registration.count({ where: { campaignId: campaign.id } }),
      prisma.registration.count({
        where: { campaignId: campaign.id, status: 'VERIFIED' }
      }),
      prisma.ambassador.count({
        where: { status: 'ACTIVE' }
      }),
      prisma.college.count(),
      prisma.referralVisit.count({
        where: { campaignId: campaign.id, eventType: 'CLICK' }
      }),
      prisma.referralVisit.groupBy({
        by: ['visitorIdentifier'],
        where: { campaignId: campaign.id, eventType: 'CLICK' }
      }),
      prisma.campaignExpense.aggregate({
        where: { campaignId: campaign.id },
        _sum: { amount: true }
      })
    ]);

    const progress = calculatePercentage(verifiedRegistrations, campaign.targetRegistrations);
    const remaining = campaign.targetRegistrations - verifiedRegistrations;
    const conversionRate = uniqueVisitors.length > 0
      ? calculatePercentage(verifiedRegistrations, uniqueVisitors.length)
      : 0;
    const spent = totalExpenses._sum.amount || 0;
    const budgetUtilization = calculatePercentage(spent, campaign.totalBudget);

    // Top ambassadors
    const topAmbassadors = await prisma.ambassador.findMany({
      where: { status: 'ACTIVE' },
      include: {
        college: { select: { name: true } }
      },
      take: 5
    });

    const ambassadorStats = await Promise.all(
      topAmbassadors.map(async (amb) => {
        const regs = await prisma.registration.count({
          where: {
            ambassadorId: amb.id,
            campaignId: campaign.id,
            status: 'VERIFIED'
          }
        });
        return { ...amb, registrations: regs };
      })
    );

    ambassadorStats.sort((a: any, b: any) => b.registrations - a.registrations);

    return {
      campaign: {
        id: campaign.id,
        name: campaign.name,
        targetRegistrations: campaign.targetRegistrations,
        totalBudget: campaign.totalBudget,
        startDate: campaign.startDate,
        endDate: campaign.endDate,
        status: campaign.status
      },
      kpis: {
        totalRegistrations,
        verifiedRegistrations,
        targetCompletion: progress,
        remaining,
        activeAmbassadors,
        totalColleges,
        totalClicks,
        uniqueVisitors: uniqueVisitors.length,
        conversionRate,
        campaignExpenditure: spent,
        remainingBudget: campaign.totalBudget - spent,
        budgetUtilization
      },
      topAmbassadors: ambassadorStats.slice(0, 5).map((a: any) => ({
        name: a.name,
        college: a.college.name,
        registrations: a.registrations
      }))
    };
  },

  async getDailyRegistrations(campaignId?: string, days: number = 7) {
    const campaign = campaignId
      ? await prisma.campaign.findUnique({ where: { id: campaignId } })
      : await prisma.campaign.findFirst({ where: { status: 'ACTIVE' } });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const registrations = await prisma.registration.findMany({
      where: {
        campaignId: campaign.id,
        createdAt: { gte: startDate }
      },
      select: {
        createdAt: true
      }
    });

    // Group by date
    const dailyData: Record<string, number> = {};
    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = date.toISOString().split('T')[0];
      dailyData[key] = 0;
    }

    registrations.forEach((reg) => {
      const key = reg.createdAt.toISOString().split('T')[0];
      if (dailyData[key] !== undefined) {
        dailyData[key]++;
      }
    });

    return Object.entries(dailyData)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date));
  },

  async getChannelDistribution(campaignId?: string) {
    const campaign = campaignId
      ? await prisma.campaign.findUnique({ where: { id: campaignId } })
      : await prisma.campaign.findFirst({ where: { status: 'ACTIVE' } });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    const registrations = await prisma.registration.findMany({
      where: { campaignId: campaign.id, status: 'VERIFIED' },
      select: { source: true }
    });

    const distribution = registrations.reduce((acc: any, reg) => {
      acc[reg.source] = (acc[reg.source] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(distribution).map(([source, count]) => ({
      source,
      count,
      percentage: calculatePercentage(count as number, registrations.length)
    }));
  },

  async getCollegePerformance(campaignId?: string) {
    const campaign = campaignId
      ? await prisma.campaign.findUnique({ where: { id: campaignId } })
      : await prisma.campaign.findFirst({ where: { status: 'ACTIVE' } });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    const colleges = await prisma.college.findMany({
      include: {
        _count: {
          select: {
            ambassadors: true
          }
        }
      }
    });

    const collegeStats = await Promise.all(
      colleges.map(async (college) => {
        const [registrations, clicks] = await Promise.all([
          prisma.registration.count({
            where: {
              collegeId: college.id,
              campaignId: campaign.id,
              status: 'VERIFIED'
            }
          }),
          prisma.referralVisit.count({
            where: {
              campaignId: campaign.id,
              eventType: 'CLICK',
              ambassador: {
                collegeId: college.id
              }
            }
          })
        ]);

        return {
          id: college.id,
          name: college.name,
          ambassadors: college._count.ambassadors,
          registrations,
          clicks,
          conversionRate: clicks > 0 ? calculatePercentage(registrations, clicks) : 0
        };
      })
    );

    return collegeStats.sort((a, b) => b.registrations - a.registrations);
  },

  async getRegistrationFunnel(campaignId?: string) {
    const campaign = campaignId
      ? await prisma.campaign.findUnique({ where: { id: campaignId } })
      : await prisma.campaign.findFirst({ where: { status: 'ACTIVE' } });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    const [uniqueVisitors, formStarts, totalRegistrations, verifiedRegistrations] = await Promise.all([
      prisma.referralVisit.groupBy({
        by: ['visitorIdentifier'],
        where: { campaignId: campaign.id, eventType: 'CLICK' }
      }),
      prisma.referralVisit.count({
        where: { campaignId: campaign.id, eventType: 'FORM_START' }
      }),
      prisma.registration.count({
        where: { campaignId: campaign.id }
      }),
      prisma.registration.count({
        where: { campaignId: campaign.id, status: 'VERIFIED' }
      })
    ]);

    return {
      uniqueVisitors: uniqueVisitors.length,
      formStarts,
      totalRegistrations,
      verifiedRegistrations,
      visitorToFormRate: uniqueVisitors.length > 0
        ? calculatePercentage(formStarts, uniqueVisitors.length)
        : 0,
      formToRegistrationRate: formStarts > 0
        ? calculatePercentage(totalRegistrations, formStarts)
        : 0,
      registrationToVerifiedRate: totalRegistrations > 0
        ? calculatePercentage(verifiedRegistrations, totalRegistrations)
        : 0
    };
  }
};
