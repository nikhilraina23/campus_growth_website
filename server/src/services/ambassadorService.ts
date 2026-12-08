import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { generateReferralCode } from '../utils';

export const ambassadorService = {
  async createAmbassador(data: {
    name: string;
    email: string;
    phone: string;
    collegeId: string;
    referralCode?: string;
  }) {
    // Check if email already exists
    const existingEmail = await prisma.ambassador.findFirst({
      where: { email: data.email }
    });

    if (existingEmail) {
      throw new AppError('Email already registered as ambassador', 409);
    }

    // Get college for code generation
    const college = await prisma.college.findUnique({
      where: { id: data.collegeId }
    });

    if (!college) {
      throw new AppError('College not found', 404);
    }

    // Generate referral code if not provided
    const referralCode = data.referralCode || 
      generateReferralCode(college.name.substring(0, 4).toUpperCase(), data.name);

    // Check if referral code is unique
    const existingCode = await prisma.ambassador.findFirst({
      where: { referralCode }
    });

    if (existingCode) {
      throw new AppError('Referral code already exists', 409);
    }

    // Create user account for ambassador
    const password = 'Ambassador#2026'; // Default password, should be changed
    const bcrypt = require('bcrypt');
    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email: data.email,
        passwordHash,
        role: 'AMBASSADOR',
        profile: {
          create: { fullName: data.name, phone: data.phone, collegeId: data.collegeId }
        }
      }
    });

    // Create ambassador
    const ambassador = await prisma.ambassador.create({
      data: {
        userId: user.id,
        collegeId: data.collegeId,
        name: data.name,
        email: data.email,
        phone: data.phone,
        referralCode,
        status: 'ACTIVE'
      },
      include: {
        college: true,
        user: {
          select: { id: true, email: true }
        }
      }
    });

    return { ...ambassador, defaultPassword: password };
  },

  async getAmbassadors(filters: {
    collegeId?: string;
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const { page = 1, limit = 20, ...where } = filters;
    const skip = (page - 1) * limit;

    const whereClause: any = {};

    if (filters.collegeId) whereClause.collegeId = filters.collegeId;
    if (filters.status) whereClause.status = filters.status;
    if (filters.search) {
      whereClause.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { email: { contains: filters.search, mode: 'insensitive' } },
        { referralCode: { contains: filters.search, mode: 'insensitive' } }
      ];
    }

    const [ambassadors, total] = await Promise.all([
      prisma.ambassador.findMany({
        where: whereClause,
        include: {
          college: { select: { name: true } }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      prisma.ambassador.count({ where: whereClause })
    ]);

    return {
      ambassadors,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  },

  async getAmbassadorById(id: string) {
    const ambassador = await prisma.ambassador.findUnique({
      where: { id },
      include: {
        college: true,
        registrations: {
          where: { status: 'VERIFIED' },
          select: {
            id: true,
            fullName: true,
            email: true,
            phone: true,
            createdAt: true
          }
        }
      }
    });

    if (!ambassador) {
      throw new AppError('Ambassador not found', 404);
    }

    return ambassador;
  },

  async updateAmbassador(id: string, data: {
    name?: string;
    phone?: string;
    status?: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
    collegeId?: string;
  }) {
    const ambassador = await prisma.ambassador.update({
      where: { id },
      data,
      include: { college: true }
    });

    return ambassador;
  },

  async deleteAmbassador(id: string) {
    await prisma.ambassador.delete({
      where: { id }
    });

    return { message: 'Ambassador deleted successfully' };
  },

  async getAmbassadorAnalytics(ambassadorId: string, campaignId?: string) {
    const campaign = campaignId 
      ? await prisma.campaign.findUnique({ where: { id: campaignId } })
      : await prisma.campaign.findFirst({ where: { status: 'ACTIVE' } });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    const [clicks, formStarts, registrations] = await Promise.all([
      prisma.referralVisit.count({
        where: {
          ambassadorId,
          campaignId: campaign.id,
          eventType: 'CLICK'
        }
      }),
      prisma.referralVisit.count({
        where: {
          ambassadorId,
          campaignId: campaign.id,
          eventType: 'FORM_START'
        }
      }),
      prisma.registration.count({
        where: {
          ambassadorId,
          campaignId: campaign.id,
          status: 'VERIFIED'
        }
      })
    ]);

    const uniqueVisitors = await prisma.referralVisit.groupBy({
      by: ['visitorIdentifier'],
      where: {
        ambassadorId,
        campaignId: campaign.id,
        eventType: 'CLICK'
      }
    });

    return {
      ambassadorId,
      campaignId: campaign.id,
      totalClicks: clicks,
      uniqueVisitors: uniqueVisitors.length,
      formStarts,
      registrations,
      conversionRate: uniqueVisitors.length > 0
        ? Math.round((registrations / uniqueVisitors.length) * 100)
        : 0
    };
  },

  async getLeaderboard(campaignId?: string) {
    const campaign = campaignId
      ? await prisma.campaign.findUnique({ where: { id: campaignId } })
      : await prisma.campaign.findFirst({ where: { status: 'ACTIVE' } });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    const ambassadors = await prisma.ambassador.findMany({
      where: { status: 'ACTIVE' },
      include: {
        college: { select: { name: true } }
      }
    });

    const stats = await Promise.all(
      ambassadors.map(async (amb) => {
        const [clicks, registrations] = await Promise.all([
          prisma.referralVisit.count({
            where: {
              ambassadorId: amb.id,
              campaignId: campaign.id,
              eventType: 'CLICK'
            }
          }),
          prisma.registration.count({
            where: {
              ambassadorId: amb.id,
              campaignId: campaign.id,
              status: 'VERIFIED'
            }
          })
        ]);

        const uniqueVisitors = await prisma.referralVisit.groupBy({
          by: ['visitorIdentifier'],
          where: {
            ambassadorId: amb.id,
            campaignId: campaign.id,
            eventType: 'CLICK'
          }
        });

        return {
          id: amb.id,
          name: amb.name,
          college: amb.college.name,
          referralCode: amb.referralCode,
          clicks,
          uniqueVisitors: uniqueVisitors.length,
          registrations,
          conversionRate: uniqueVisitors.length > 0
            ? Math.round((registrations / uniqueVisitors.length) * 100)
            : 0
        };
      })
    );

    // Sort by registrations, then conversion rate, then clicks
    stats.sort((a, b) => 
      b.registrations - a.registrations ||
      b.conversionRate - a.conversionRate ||
      b.clicks - a.clicks
    );

    return stats.map((s, index) => ({ rank: index + 1, ...s }));
  }
};
