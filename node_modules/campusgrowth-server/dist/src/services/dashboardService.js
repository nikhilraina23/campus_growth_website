"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dashboardService = void 0;
const database_1 = __importDefault(require("../config/database"));
const errorHandler_1 = require("../middleware/errorHandler");
const utils_1 = require("../utils");
exports.dashboardService = {
    async getOverview(campaignId) {
        const campaign = campaignId
            ? await database_1.default.campaign.findUnique({ where: { id: campaignId } })
            : await database_1.default.campaign.findFirst({ where: { status: 'ACTIVE' } });
        if (!campaign) {
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        const [totalRegistrations, verifiedRegistrations, activeAmbassadors, totalColleges, totalClicks, uniqueVisitors, totalExpenses] = await Promise.all([
            database_1.default.registration.count({ where: { campaignId: campaign.id } }),
            database_1.default.registration.count({
                where: { campaignId: campaign.id, status: 'VERIFIED' }
            }),
            database_1.default.ambassador.count({
                where: { status: 'ACTIVE' }
            }),
            database_1.default.college.count(),
            database_1.default.referralVisit.count({
                where: { campaignId: campaign.id, eventType: 'CLICK' }
            }),
            database_1.default.referralVisit.groupBy({
                by: ['visitorIdentifier'],
                where: { campaignId: campaign.id, eventType: 'CLICK' }
            }),
            database_1.default.campaignExpense.aggregate({
                where: { campaignId: campaign.id },
                _sum: { amount: true }
            })
        ]);
        const progress = (0, utils_1.calculatePercentage)(verifiedRegistrations, campaign.targetRegistrations);
        const remaining = campaign.targetRegistrations - verifiedRegistrations;
        const conversionRate = uniqueVisitors.length > 0
            ? (0, utils_1.calculatePercentage)(verifiedRegistrations, uniqueVisitors.length)
            : 0;
        const spent = totalExpenses._sum.amount || 0;
        const budgetUtilization = (0, utils_1.calculatePercentage)(spent, campaign.totalBudget);
        // Top ambassadors
        const topAmbassadors = await database_1.default.ambassador.findMany({
            where: { status: 'ACTIVE' },
            include: {
                college: { select: { name: true } }
            },
            take: 5
        });
        const ambassadorStats = await Promise.all(topAmbassadors.map(async (amb) => {
            const regs = await database_1.default.registration.count({
                where: {
                    ambassadorId: amb.id,
                    campaignId: campaign.id,
                    status: 'VERIFIED'
                }
            });
            return { ...amb, registrations: regs };
        }));
        ambassadorStats.sort((a, b) => b.registrations - a.registrations);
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
            topAmbassadors: ambassadorStats.slice(0, 5).map((a) => ({
                name: a.name,
                college: a.college.name,
                registrations: a.registrations
            }))
        };
    },
    async getDailyRegistrations(campaignId, days = 7) {
        const campaign = campaignId
            ? await database_1.default.campaign.findUnique({ where: { id: campaignId } })
            : await database_1.default.campaign.findFirst({ where: { status: 'ACTIVE' } });
        if (!campaign) {
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);
        const registrations = await database_1.default.registration.findMany({
            where: {
                campaignId: campaign.id,
                createdAt: { gte: startDate }
            },
            select: {
                createdAt: true
            }
        });
        // Group by date
        const dailyData = {};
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
    async getChannelDistribution(campaignId) {
        const campaign = campaignId
            ? await database_1.default.campaign.findUnique({ where: { id: campaignId } })
            : await database_1.default.campaign.findFirst({ where: { status: 'ACTIVE' } });
        if (!campaign) {
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        const registrations = await database_1.default.registration.findMany({
            where: { campaignId: campaign.id, status: 'VERIFIED' },
            select: { source: true }
        });
        const distribution = registrations.reduce((acc, reg) => {
            acc[reg.source] = (acc[reg.source] || 0) + 1;
            return acc;
        }, {});
        return Object.entries(distribution).map(([source, count]) => ({
            source,
            count,
            percentage: (0, utils_1.calculatePercentage)(count, registrations.length)
        }));
    },
    async getCollegePerformance(campaignId) {
        const campaign = campaignId
            ? await database_1.default.campaign.findUnique({ where: { id: campaignId } })
            : await database_1.default.campaign.findFirst({ where: { status: 'ACTIVE' } });
        if (!campaign) {
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        const colleges = await database_1.default.college.findMany({
            include: {
                _count: {
                    select: {
                        ambassadors: true
                    }
                }
            }
        });
        const collegeStats = await Promise.all(colleges.map(async (college) => {
            const [registrations, clicks] = await Promise.all([
                database_1.default.registration.count({
                    where: {
                        collegeId: college.id,
                        campaignId: campaign.id,
                        status: 'VERIFIED'
                    }
                }),
                database_1.default.referralVisit.count({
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
                conversionRate: clicks > 0 ? (0, utils_1.calculatePercentage)(registrations, clicks) : 0
            };
        }));
        return collegeStats.sort((a, b) => b.registrations - a.registrations);
    },
    async getRegistrationFunnel(campaignId) {
        const campaign = campaignId
            ? await database_1.default.campaign.findUnique({ where: { id: campaignId } })
            : await database_1.default.campaign.findFirst({ where: { status: 'ACTIVE' } });
        if (!campaign) {
            throw new errorHandler_1.AppError('Campaign not found', 404);
        }
        const [uniqueVisitors, formStarts, totalRegistrations, verifiedRegistrations] = await Promise.all([
            database_1.default.referralVisit.groupBy({
                by: ['visitorIdentifier'],
                where: { campaignId: campaign.id, eventType: 'CLICK' }
            }),
            database_1.default.referralVisit.count({
                where: { campaignId: campaign.id, eventType: 'FORM_START' }
            }),
            database_1.default.registration.count({
                where: { campaignId: campaign.id }
            }),
            database_1.default.registration.count({
                where: { campaignId: campaign.id, status: 'VERIFIED' }
            })
        ]);
        return {
            uniqueVisitors: uniqueVisitors.length,
            formStarts,
            totalRegistrations,
            verifiedRegistrations,
            visitorToFormRate: uniqueVisitors.length > 0
                ? (0, utils_1.calculatePercentage)(formStarts, uniqueVisitors.length)
                : 0,
            formToRegistrationRate: formStarts > 0
                ? (0, utils_1.calculatePercentage)(totalRegistrations, formStarts)
                : 0,
            registrationToVerifiedRate: totalRegistrations > 0
                ? (0, utils_1.calculatePercentage)(verifiedRegistrations, totalRegistrations)
                : 0
        };
    }
};
