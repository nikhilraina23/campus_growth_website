import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

export const collegeService = {
  async createCollege(data: {
    name: string;
    location?: string;
    state?: string;
  }) {
    const existingCollege = await prisma.college.findFirst({
      where: { name: { equals: data.name, mode: 'insensitive' } }
    });

    if (existingCollege) {
      throw new AppError('College already exists', 409);
    }

    const college = await prisma.college.create({
      data
    });

    return college;
  },

  async getColleges(filters: {
    search?: string;
    state?: string;
    page?: number;
    limit?: number;
  }) {
    const { page = 1, limit = 20, ...where } = filters;
    const skip = (page - 1) * limit;

    const whereClause: any = {};

    if (filters.state) whereClause.state = filters.state;
    if (filters.search) {
      whereClause.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { location: { contains: filters.search, mode: 'insensitive' } }
      ];
    }

    const [colleges, total] = await Promise.all([
      prisma.college.findMany({
        where: whereClause,
        include: {
          _count: {
            select: {
              ambassadors: true,
              registrations: true
            }
          }
        },
        orderBy: { name: 'asc' },
        skip,
        take: limit
      }),
      prisma.college.count({ where: whereClause })
    ]);

    return {
      colleges,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  },

  async getCollegeById(id: string) {
    const college = await prisma.college.findUnique({
      where: { id },
      include: {
        ambassadors: {
          where: { status: 'ACTIVE' },
          select: {
            id: true,
            name: true,
            email: true,
            referralCode: true
          }
        },
        _count: {
          select: {
            ambassadors: true,
            registrations: true
          }
        }
      }
    });

    if (!college) {
      throw new AppError('College not found', 404);
    }

    return college;
  },

  async updateCollege(id: string, data: {
    name?: string;
    location?: string;
    state?: string;
  }) {
    const college = await prisma.college.update({
      where: { id },
      data
    });

    return college;
  },

  async deleteCollege(id: string) {
    // Check if college has ambassadors or registrations
    const college = await prisma.college.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            ambassadors: true,
            registrations: true
          }
        }
      }
    });

    if (!college) {
      throw new AppError('College not found', 404);
    }

    if (college._count.ambassadors > 0 || college._count.registrations > 0) {
      throw new AppError('Cannot delete college with existing ambassadors or registrations', 400);
    }

    await prisma.college.delete({
      where: { id }
    });

    return { message: 'College deleted successfully' };
  },

  async getCollegeAnalytics(collegeId: string, campaignId?: string) {
    const campaign = campaignId
      ? await prisma.campaign.findUnique({ where: { id: campaignId } })
      : await prisma.campaign.findFirst({ where: { status: 'ACTIVE' } });

    if (!campaign) {
      throw new AppError('Campaign not found', 404);
    }

    const college = await prisma.college.findUnique({
      where: { id: collegeId },
      include: {
        _count: {
          select: {
            ambassadors: true
          }
        }
      }
    });

    if (!college) {
      throw new AppError('College not found', 404);
    }

    const [registrations, clicks] = await Promise.all([
      prisma.registration.count({
        where: {
          collegeId,
          campaignId: campaign.id,
          status: 'VERIFIED'
        }
      }),
      prisma.referralVisit.count({
        where: {
          campaignId: campaign.id,
          eventType: 'CLICK',
          ambassador: {
            collegeId
          }
        }
      })
    ]);

    return {
      collegeId,
      collegeName: college.name,
      campaignId: campaign.id,
      totalAmbassadors: college._count.ambassadors,
      registrations,
      clicks,
      conversionRate: clicks > 0 ? Math.round((registrations / clicks) * 100) : 0
    };
  }
};
