"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.campaignService = void 0;
const database_1 = __importDefault(require("../config/database"));
const errorHandler_1 = require("../middleware/errorHandler");
exports.campaignService = {
    async createCampaign(data) {
        // If creating an active campaign, deactivate existing ones
        if (data.enforceCapacity !== false) {
            await database_1.default.campaign.updateMany({
                where: { status: 'ACTIVE' },
                data: { status: 'COMPLETED' }
            });
        }
        const campaign = await database_1.default.campaign.create({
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
    async getCampaigns(filters) {
        const { page = 1, limit = 20, ...where } = filters;
        const skip = (page - 1) * limit;
        const whereClause = {};
        if (filters.status)
            whereClause.status = filters.status;
        const [campaigns, total] = await Promise.all([
            database_1.default.campaign.findMany({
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
            database_1.default.campaign.count({ where: whereClause })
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
    async getCampaignById(id) {
        const campaign = await database_1.default.campaign.findUnique({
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
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        return campaign;
    },
    async updateCampaign(id, data) {
        // If setting to active, deactivate other active campaigns
        if (data.status === 'ACTIVE') {
            await database_1.default.campaign.updateMany({
                where: { status: 'ACTIVE', id: { not: id } },
                data: { status: 'COMPLETED' }
            });
        }
        const campaign = await database_1.default.campaign.update({
            where: { id },
            data: {
                ...data,
                startDate: data.startDate ? new Date(data.startDate) : undefined,
                endDate: data.endDate ? new Date(data.endDate) : undefined
            }
        });
        return campaign;
    },
    async deleteCampaign(id) {
        const campaign = await database_1.default.campaign.findUnique({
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
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        if (campaign._count.registrations > 0) {
            throw new errorHandler_1.AppError('Cannot delete campaign with existing registrations', 400);
        }
        await database_1.default.campaign.delete({
            where: { id }
        });
        return { message: 'Campaign deleted successfully' };
    },
    async getActiveCampaign() {
        const campaign = await database_1.default.campaign.findFirst({
            where: { status: 'ACTIVE' },
            orderBy: { createdAt: 'desc' }
        });
        return campaign;
    },
    async getCampaignAnalytics(campaignId) {
        const campaign = await database_1.default.campaign.findUnique({
            where: { id: campaignId }
        });
        if (!campaign) {
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        const [totalRegistrations, verifiedRegistrations, uniqueClicks] = await Promise.all([
            database_1.default.registration.count({
                where: { campaignId }
            }),
            database_1.default.registration.count({
                where: { campaignId, status: 'VERIFIED' }
            }),
            database_1.default.referralVisit.groupBy({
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
