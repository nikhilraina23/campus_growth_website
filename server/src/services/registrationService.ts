import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';
import { generateRegistrationCode, sanitizePhone } from '../utils';

export const registrationService = {
  async createRegistration(data: {
    fullName: string;
    email: string;
    phone: string;
    collegeName: string;
    branch: string;
    academicYear: string;
    graduationYear: number;
    referralCode?: string;
    source: string;
  }) {
    // Check for duplicate email
    const existingEmail = await prisma.registration.findUnique({
      where: { email: data.email }
    });

    if (existingEmail) {
      throw new AppError('Email already registered', 409);
    }

    // Check for duplicate phone
    const existingPhone = await prisma.registration.findUnique({
      where: { phone: sanitizePhone(data.phone) }
    });

    if (existingPhone) {
      throw new AppError('Phone number already registered', 409);
    }

    // Get or create college
    let college = await prisma.college.findFirst({
      where: { name: { equals: data.collegeName, mode: 'insensitive' } }
    });

    if (!college) {
      college = await prisma.college.create({
        data: { name: data.collegeName }
      });
    }

    // Get active campaign
    const campaign = await prisma.campaign.findFirst({
      where: { status: 'ACTIVE' },
      orderBy: { id: 'desc' }
    });

    if (!campaign) {
      throw new AppError('No active campaign', 404);
    }

    // Check capacity
    if (campaign.enforceCapacity) {
      const registrationCount = await prisma.registration.count({
        where: { campaignId: campaign.id, status: 'VERIFIED' }
      });

      if (registrationCount >= campaign.targetRegistrations) {
        throw new AppError('Registration capacity reached', 400);
      }
    }

    // Validate referral code and get ambassador
    let ambassadorId: string | null = null;
    if (data.referralCode) {
      const ambassador = await prisma.ambassador.findFirst({
        where: { referralCode: data.referralCode, status: 'ACTIVE' }
      });

      if (!ambassador) {
        throw new AppError('Invalid referral code', 422);
      }

      ambassadorId = ambassador.id;
    }

    // Create registration
    const registration = await prisma.registration.create({
      data: {
        registrationCode: generateRegistrationCode(),
        fullName: data.fullName,
        email: data.email,
        phone: sanitizePhone(data.phone),
        collegeId: college.id,
        branch: data.branch,
        academicYear: data.academicYear,
        graduationYear: data.graduationYear,
        ambassadorId,
        campaignId: campaign.id,
        source: data.source,
        status: 'PENDING'
      },
      include: {
        college: true,
        ambassador: true,
        campaign: true
      }
    });

    // Track referral event if applicable
    if (ambassadorId) {
      await prisma.referralVisit.create({
        data: {
          ambassadorId,
          campaignId: campaign.id,
          visitorIdentifier: data.email,
          source: data.source,
          eventType: 'REGISTRATION'
        }
      });
    }

    return registration;
  },

  async getRegistrations(filters: {
    campaignId?: string;
    collegeId?: string;
    ambassadorId?: string;
    source?: string;
    status?: string;
    search?: string;
    page?: number;
    limit?: number;
  }) {
    const { page = 1, limit = 20, ...where } = filters;
    const skip = (page - 1) * limit;

    const whereClause: any = {};

    if (filters.campaignId) whereClause.campaignId = filters.campaignId;
    if (filters.collegeId) whereClause.collegeId = filters.collegeId;
    if (filters.ambassadorId) whereClause.ambassadorId = filters.ambassadorId;
    if (filters.source) whereClause.source = filters.source;
    if (filters.status) whereClause.status = filters.status;
    if (filters.search) {
      whereClause.OR = [
        { fullName: { contains: filters.search, mode: 'insensitive' } },
        { email: { contains: filters.search, mode: 'insensitive' } },
        { phone: { contains: filters.search } }
      ];
    }

    const [registrations, total] = await Promise.all([
      prisma.registration.findMany({
        where: whereClause,
        include: {
          college: { select: { name: true } },
          ambassador: { select: { name: true, referralCode: true } }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      prisma.registration.count({ where: whereClause })
    ]);

    return {
      registrations,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  },

  async getRegistrationById(id: string) {
    const registration = await prisma.registration.findUnique({
      where: { id },
      include: {
        college: true,
        ambassador: true,
        campaign: true
      }
    });

    if (!registration) {
      throw new AppError('Registration not found', 404);
    }

    return registration;
  },

  async updateRegistrationStatus(id: string, status: 'PENDING' | 'VERIFIED' | 'REJECTED') {
    const registration = await prisma.registration.update({
      where: { id },
      data: { status },
      include: {
        college: true,
        ambassador: true,
        campaign: true
      }
    });

    return registration;
  },

  async getRegistrationStats(campaignId?: string) {
    const where = campaignId ? { campaignId } : {};

    const [total, verified, pending, rejected] = await Promise.all([
      prisma.registration.count({ where }),
      prisma.registration.count({ where: { ...where, status: 'VERIFIED' } }),
      prisma.registration.count({ where: { ...where, status: 'PENDING' } }),
      prisma.registration.count({ where: { ...where, status: 'REJECTED' } })
    ]);

    return { total, verified, pending, rejected };
  }
};
