"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.referralService = void 0;
const database_1 = __importDefault(require("../config/database"));
const errorHandler_1 = require("../middleware/errorHandler");
exports.referralService = {
    async validateReferralCode(code) {
        const ambassador = await database_1.default.ambassador.findFirst({
            where: { referralCode: code, status: 'ACTIVE' },
            include: {
                college: { select: { name: true } }
            }
        });
        if (!ambassador) {
            throw new errorHandler_1.AppError('Invalid referral code', 404);
        }
        return {
            ambassadorId: ambassador.id,
            ambassadorName: ambassador.name,
            collegeName: ambassador.college.name,
            referralCode: ambassador.referralCode
        };
    },
    async trackReferralClick(data) {
        // Check if this visitor already clicked today
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const existingVisit = await database_1.default.referralVisit.findFirst({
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
        const visit = await database_1.default.referralVisit.create({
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
    async trackFormStart(data) {
        const visit = await database_1.default.referralVisit.create({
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
    async getReferralAnalytics(campaignId) {
        const where = campaignId ? { campaignId } : {};
        const [clicks, formStarts, registrations] = await Promise.all([
            database_1.default.referralVisit.count({
                where: { ...where, eventType: 'CLICK' }
            }),
            database_1.default.referralVisit.count({
                where: { ...where, eventType: 'FORM_START' }
            }),
            database_1.default.referralVisit.count({
                where: { ...where, eventType: 'REGISTRATION' }
            })
        ]);
        const uniqueVisitors = await database_1.default.referralVisit.groupBy({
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
