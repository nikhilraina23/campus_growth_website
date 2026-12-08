import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

export const referralService = {
  async validateReferralCode(code: string) {
    const ambassador = await prisma.ambassador.findFirst({
      where: { referralCode: code, status: 'ACTIVE' },
      include: {
        college: { select: { name: true } }
      }
    });

    if (!ambassador) {
      throw new AppError('Invalid referral code', 404);
    }

    return {
      ambassadorId: ambassador.id,
      ambassadorName: ambassador.name,
      collegeName: ambassador.college.name,
      referralCode: ambassador.referralCode
    };
  },

  async trackReferralClick(data: {
    ambassadorId: string;
    campaignId: string;
    visitorIdentifier: string;
    source: string;
  }) {
    // Check if this visitor already clicked today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingVisit = await prisma.referralVisit.findFirst({
      where: {
        ambassadorId: data.ambassadorId,
        visitorIdentifier: data.visitorIdentifier,
        eventType: 'CLICK',
        visitedAt: { gte: today }
      }
    });

    if (existingVisit) {
      return { alreadyTracked: true, visitId: existingVisit.id };
    }

    const visit = await prisma.referralVisit.create({
      data: {
        ambassadorId: data.ambassadorId,
        campaignId: data.campaignId,
        visitorIdentifier: data.visitorIdentifier,
        source: data.source,
        eventType: 'CLICK'
      }
    });

    return { alreadyTracked: false, visitId: visit.id };
  },

  async trackFormStart(data: {
    ambassadorId: string;
    campaignId: string;
    visitorIdentifier: string;
    source: string;
  }) {
    const visit = await prisma.referralVisit.create({
      data: {
        ambassadorId: data.ambassadorId,
        campaignId: data.campaignId,
        visitorIdentifier: data.visitorIdentifier,
        source: data.source,
        eventType: 'FORM_START'
      }
    });

    return visit;
  },

  async getReferralAnalytics(campaignId?: string) {
    const where = campaignId ? { campaignId } : {};

    const [clicks, formStarts, registrations] = await Promise.all([
      prisma.referralVisit.count({
        where: { ...where, eventType: 'CLICK' }
      }),
      prisma.referralVisit.count({
        where: { ...where, eventType: 'FORM_START' }
      }),
      prisma.referralVisit.count({
        where: { ...where, eventType: 'REGISTRATION' }
      })
    ]);

    const uniqueVisitors = await prisma.referralVisit.groupBy({
      by: ['visitorIdentifier'],
      where: { ...where, eventType: 'CLICK' }
    });

    return {
      totalClicks: clicks,
      uniqueVisitors: uniqueVisitors.length,
      formStarts,
      registrations,
      conversionRate: uniqueVisitors.length > 0
        ? Math.round((registrations / uniqueVisitors.length) * 100)
        : 0
    };
  }
};
