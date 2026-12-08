"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.collegeService = void 0;
const database_1 = __importDefault(require("../config/database"));
const errorHandler_1 = require("../middleware/errorHandler");
exports.collegeService = {
    async createCollege(data) {
        const existingCollege = await database_1.default.college.findFirst({
            where: { name: { equals: data.name, mode: 'insensitive' } }
        });
        if (existingCollege) {
            throw new errorHandler_1.AppError('College already exists', 409);
        }
        const college = await database_1.default.college.create({
            data
        });
        return college;
    },
    async getColleges(filters) {
        const { page = 1, limit = 20, ...where } = filters;
        const skip = (page - 1) * limit;
        const whereClause = {};
        if (filters.state)
            whereClause.state = filters.state;
        if (filters.search) {
            whereClause.OR = [
                { name: { contains: filters.search, mode: 'insensitive' } },
                { location: { contains: filters.search, mode: 'insensitive' } }
            ];
        }
        const [colleges, total] = await Promise.all([
            database_1.default.college.findMany({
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
            database_1.default.college.count({ where: whereClause })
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
    async getCollegeById(id) {
        const college = await database_1.default.college.findUnique({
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
            throw new errorHandler_1.AppError('College not found', 404);
        }
        return college;
    },
    async updateCollege(id, data) {
        const college = await database_1.default.college.update({
            where: { id },
            data
        });
        return college;
    },
    async deleteCollege(id) {
        // Check if college has ambassadors or registrations
        const college = await database_1.default.college.findUnique({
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
            throw new errorHandler_1.AppError('College not found', 404);
        }
        if (college._count.ambassadors > 0 || college._count.registrations > 0) {
            throw new errorHandler_1.AppError('Cannot delete college with existing ambassadors or registrations', 400);
        }
        await database_1.default.college.delete({
            where: { id }
        });
        return { message: 'College deleted successfully' };
    },
    async getCollegeAnalytics(collegeId, campaignId) {
        const campaign = campaignId
            ? await database_1.default.campaign.findUnique({ where: { id: campaignId } })
            : await database_1.default.campaign.findFirst({ where: { status: 'ACTIVE' } });
        if (!campaign) {
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        const college = await database_1.default.college.findUnique({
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
            throw new errorHandler_1.AppError('College not found', 404);
        }
        const [registrations, clicks] = await Promise.all([
            database_1.default.registration.count({
                where: {
                    collegeId,
                    campaignId: campaign.id,
                    status: 'VERIFIED'
                }
            }),
            database_1.default.referralVisit.count({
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
