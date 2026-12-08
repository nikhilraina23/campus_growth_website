"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ambassadorService = void 0;
const database_1 = __importDefault(require("../config/database"));
const errorHandler_1 = require("../middleware/errorHandler");
const utils_1 = require("../utils");
exports.ambassadorService = {
    async createAmbassador(data) {
        // Check if email already exists
        const existingEmail = await database_1.default.ambassador.findFirst({
            where: { email: data.email }
        });
        if (existingEmail) {
            throw new errorHandler_1.AppError('Email already registered as ambassador', 409);
        }
        // Get college for code generation
        const college = await database_1.default.college.findUnique({
            where: { id: data.collegeId }
        });
        if (!college) {
            throw new errorHandler_1.AppError('College not found', 404);
        }
        // Generate referral code if not provided
        const referralCode = data.referralCode ||
            (0, utils_1.generateReferralCode)(college.name.substring(0, 4).toUpperCase(), data.name);
        // Check if referral code is unique
        const existingCode = await database_1.default.ambassador.findFirst({
            where: { referralCode }
        });
        if (existingCode) {
            throw new errorHandler_1.AppError('Referral code already exists', 409);
        }
        // Create user account for ambassador
        const password = 'Ambassador#2026'; // Default password, should be changed
        const bcrypt = require('bcrypt');
        const passwordHash = await bcrypt.hash(password, 10);
        const user = await database_1.default.user.create({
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
        const ambassador = await database_1.default.ambassador.create({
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
    async getAmbassadors(filters) {
        const { page = 1, limit = 20, ...where } = filters;
        const skip = (page - 1) * limit;
        const whereClause = {};
        if (filters.collegeId)
            whereClause.collegeId = filters.collegeId;
        if (filters.status)
            whereClause.status = filters.status;
        if (filters.search) {
            whereClause.OR = [
                { name: { contains: filters.search, mode: 'insensitive' } },
                { email: { contains: filters.search, mode: 'insensitive' } },
                { referralCode: { contains: filters.search, mode: 'insensitive' } }
            ];
        }
        const [ambassadors, total] = await Promise.all([
            database_1.default.ambassador.findMany({
                where: whereClause,
                include: {
                    college: { select: { name: true } }
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: limit
            }),
            database_1.default.ambassador.count({ where: whereClause })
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
    async getAmbassadorById(id) {
        const ambassador = await database_1.default.ambassador.findUnique({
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
            throw new errorHandler_1.AppError('Ambassador not found', 404);
        }
        return ambassador;
    },
    async updateAmbassador(id, data) {
        const ambassador = await database_1.default.ambassador.update({
            where: { id },
            data,
            include: { college: true }
        });
        return ambassador;
    },
    async deleteAmbassador(id) {
        await database_1.default.ambassador.delete({
            where: { id }
        });
        return { message: 'Ambassador deleted successfully' };
    },
    async getAmbassadorAnalytics(ambassadorId, campaignId) {
        const campaign = campaignId
            ? await database_1.default.campaign.findUnique({ where: { id: campaignId } })
            : await database_1.default.campaign.findFirst({ where: { status: 'ACTIVE' } });
        if (!campaign) {
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        const [clicks, formStarts, registrations] = await Promise.all([
            database_1.default.referralVisit.count({
                where: {
                    ambassadorId,
                    campaignId: campaign.id,
                    eventType: 'CLICK'
                }
            }),
            database_1.default.referralVisit.count({
                where: {
                    ambassadorId,
                    campaignId: campaign.id,
                    eventType: 'FORM_START'
                }
            }),
            database_1.default.registration.count({
                where: {
                    ambassadorId,
                    campaignId: campaign.id,
                    status: 'VERIFIED'
                }
            })
        ]);
        const uniqueVisitors = await database_1.default.referralVisit.groupBy({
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
    async getLeaderboard(campaignId) {
        const campaign = campaignId
            ? await database_1.default.campaign.findUnique({ where: { id: campaignId } })
            : await database_1.default.campaign.findFirst({ where: { status: 'ACTIVE' } });
        if (!campaign) {
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        const ambassadors = await database_1.default.ambassador.findMany({
            where: { status: 'ACTIVE' },
            include: {
                college: { select: { name: true } }
            }
        });
        const stats = await Promise.all(ambassadors.map(async (amb) => {
            const [clicks, registrations] = await Promise.all([
                database_1.default.referralVisit.count({
                    where: {
                        ambassadorId: amb.id,
                        campaignId: campaign.id,
                        eventType: 'CLICK'
                    }
                }),
                database_1.default.registration.count({
                    where: {
                        ambassadorId: amb.id,
                        campaignId: campaign.id,
                        status: 'VERIFIED'
                    }
                })
            ]);
            const uniqueVisitors = await database_1.default.referralVisit.groupBy({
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
        }));
        // Sort by registrations, then conversion rate, then clicks
        stats.sort((a, b) => b.registrations - a.registrations ||
            b.conversionRate - a.conversionRate ||
            b.clicks - a.clicks);
        return stats.map((s, index) => ({ rank: index + 1, ...s }));
    }
};
