"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dashboardController = void 0;
const dashboardService_1 = require("../services/dashboardService");
exports.dashboardController = {
    async getOverview(req, res) {
        const campaignId = req.query.campaignId;
        const overview = await dashboardService_1.dashboardService.getOverview(campaignId);
        res.json(overview);
    },
    async getDailyRegistrations(req, res) {
        const campaignId = req.query.campaignId;
        const days = req.query.days ? parseInt(req.query.days) : 7;
        const data = await dashboardService_1.dashboardService.getDailyRegistrations(campaignId, days);
        res.json(data);
    },
    async getChannelDistribution(req, res) {
        const campaignId = req.query.campaignId;
        const distribution = await dashboardService_1.dashboardService.getChannelDistribution(campaignId);
        res.json(distribution);
    },
    async getCollegePerformance(req, res) {
        const campaignId = req.query.campaignId;
        const performance = await dashboardService_1.dashboardService.getCollegePerformance(campaignId);
        res.json(performance);
    },
    async getRegistrationFunnel(req, res) {
        const campaignId = req.query.campaignId;
        const funnel = await dashboardService_1.dashboardService.getRegistrationFunnel(campaignId);
        res.json(funnel);
    }
};
