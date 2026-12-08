"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.campaignController = void 0;
const campaignService_1 = require("../services/campaignService");
exports.campaignController = {
    async createCampaign(req, res) {
        const data = req.body;
        const campaign = await campaignService_1.campaignService.createCampaign(data);
        res.status(201).json(campaign);
    },
    async getCampaigns(req, res) {
        const filters = {
            status: req.query.status,
            page: req.query.page ? parseInt(req.query.page) : undefined,
            limit: req.query.limit ? parseInt(req.query.limit) : undefined,
        };
        const result = await campaignService_1.campaignService.getCampaigns(filters);
        res.json(result);
    },
    async getCampaignById(req, res) {
        const { id } = req.params;
        const campaign = await campaignService_1.campaignService.getCampaignById(id);
        res.json(campaign);
    },
    async updateCampaign(req, res) {
        const { id } = req.params;
        const data = req.body;
        const campaign = await campaignService_1.campaignService.updateCampaign(id, data);
        res.json(campaign);
    },
    async deleteCampaign(req, res) {
        const { id } = req.params;
        const result = await campaignService_1.campaignService.deleteCampaign(id);
        res.json(result);
    },
    async getActiveCampaign(req, res) {
        const campaign = await campaignService_1.campaignService.getActiveCampaign();
        res.json(campaign);
    },
    async getCampaignAnalytics(req, res) {
        const { id } = req.params;
        const analytics = await campaignService_1.campaignService.getCampaignAnalytics(id);
        res.json(analytics);
    }
};
