"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.referralController = void 0;
const referralService_1 = require("../services/referralService");
exports.referralController = {
    async validateReferralCode(req, res) {
        const { code } = req.params;
        const result = await referralService_1.referralService.validateReferralCode(code);
        res.json(result);
    },
    async trackReferralClick(req, res) {
        const { code } = req.params;
        const { visitorIdentifier, source } = req.body;
        // First validate the code to get ambassador info
        const validation = await referralService_1.referralService.validateReferralCode(code);
        // Get active campaign
        const prisma = require('../config/database').default;
        const campaign = await prisma.campaign.findFirst({
            where: { status: 'ACTIVE' }
        });
        if (!campaign) {
            return res.status(404).json({ error: 'No active campaign' });
        }
        const result = await referralService_1.referralService.trackReferralClick({
            ambassadorId: validation.ambassadorId,
            campaignId: campaign.id,
            visitorIdentifier,
            source: source || 'direct'
        });
        res.json(result);
    },
    async trackFormStart(req, res) {
        const { code } = req.params;
        const { visitorIdentifier, source } = req.body;
        const validation = await referralService_1.referralService.validateReferralCode(code);
        const prisma = require('../config/database').default;
        const campaign = await prisma.campaign.findFirst({
            where: { status: 'ACTIVE' }
        });
        if (!campaign) {
            return res.status(404).json({ error: 'No active campaign' });
        }
        const result = await referralService_1.referralService.trackFormStart({
            ambassadorId: validation.ambassadorId,
            campaignId: campaign.id,
            visitorIdentifier,
            source: source || 'direct'
        });
        res.json(result);
    },
    async getReferralAnalytics(req, res) {
        const campaignId = req.query.campaignId;
        const analytics = await referralService_1.referralService.getReferralAnalytics(campaignId);
        res.json(analytics);
    }
};
