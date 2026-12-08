"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registrationService = void 0;
const database_1 = __importDefault(require("../config/database"));
const errorHandler_1 = require("../middleware/errorHandler");
const utils_1 = require("../utils");
exports.registrationService = {
    async createRegistration(data) {
        // Check for duplicate email
        const existingEmail = await database_1.default.registration.findUnique({
            where: { email: data.email }
        });
        if (existingEmail) {
            throw new errorHandler_1.AppError('Email already registered', 409);
        }
        // Check for duplicate phone
        const existingPhone = await database_1.default.registration.findUnique({
            where: { phone: (0, utils_1.sanitizePhone)(data.phone) }
        });
        if (existingPhone) {
            throw new errorHandler_1.AppError('Phone number already registered', 409);
        }
        // Get or create college
        let college = await database_1.default.college.findFirst({
            where: { name: { equals: data.collegeName, mode: 'insensitive' } }
        });
        if (!college) {
            college = await database_1.default.college.create({
                data: { name: data.collegeName }
            });
        }
        // Get active campaign
        const campaign = await database_1.default.campaign.findFirst({
            where: { status: 'ACTIVE' },
            orderBy: { id: 'desc' }
        });
        if (!campaign) {
            throw new errorHandler_1.AppError('No active campaign', 404);
        }
        // Check capacity
        if (campaign.enforceCapacity) {
            const registrationCount = await database_1.default.registration.count({
                where: { campaignId: campaign.id, status: 'VERIFIED' }
            });
            if (registrationCount >= campaign.targetRegistrations) {
                throw new errorHandler_1.AppError('Registration capacity reached', 400);
            }
        }
        // Validate referral code and get ambassador
        let ambassadorId = null;
        if (data.referralCode) {
            const ambassador = await database_1.default.ambassador.findFirst({
                where: { referralCode: data.referralCode, status: 'ACTIVE' }
            });
            if (!ambassador) {
                throw new errorHandler_1.AppError('Invalid referral code', 422);
            }
            ambassadorId = ambassador.id;
        }
        // Create registration
        const registration = await database_1.default.registration.create({
            data: {
                registrationCode: (0, utils_1.generateRegistrationCode)(),
                fullName: data.fullName,
                email: data.email,
                phone: (0, utils_1.sanitizePhone)(data.phone),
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
            await database_1.default.referralVisit.create({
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
    async getRegistrations(filters) {
        const { page = 1, limit = 20, ...where } = filters;
        const skip = (page - 1) * limit;
        const whereClause = {};
        if (filters.campaignId)
            whereClause.campaignId = filters.campaignId;
        if (filters.collegeId)
            whereClause.collegeId = filters.collegeId;
        if (filters.ambassadorId)
            whereClause.ambassadorId = filters.ambassadorId;
        if (filters.source)
            whereClause.source = filters.source;
        if (filters.status)
            whereClause.status = filters.status;
        if (filters.search) {
            whereClause.OR = [
                { fullName: { contains: filters.search, mode: 'insensitive' } },
                { email: { contains: filters.search, mode: 'insensitive' } },
                { phone: { contains: filters.search } }
            ];
        }
        const [registrations, total] = await Promise.all([
            database_1.default.registration.findMany({
                where: whereClause,
                include: {
                    college: { select: { name: true } },
                    ambassador: { select: { name: true, referralCode: true } }
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit
            }),
            database_1.default.registration.count({ where: whereClause })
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
    async getRegistrationById(id) {
        const registration = await database_1.default.registration.findUnique({
            where: { id },
            include: {
                college: true,
                ambassador: true,
                campaign: true
            }
        });
        if (!registration) {
            throw new errorHandler_1.AppError('Registration not found', 404);
        }
        return registration;
    },
    async updateRegistrationStatus(id, status) {
        const registration = await database_1.default.registration.update({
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
    async getRegistrationStats(campaignId) {
        const where = campaignId ? { campaignId } : {};
        const [total, verified, pending, rejected] = await Promise.all([
            database_1.default.registration.count({ where }),
            database_1.default.registration.count({ where: { ...where, status: 'VERIFIED' } }),
            database_1.default.registration.count({ where: { ...where, status: 'PENDING' } }),
            database_1.default.registration.count({ where: { ...where, status: 'REJECTED' } })
        ]);
        return { total, verified, pending, rejected };
    }
};
