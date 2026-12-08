"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ambassadorController = void 0;
const ambassadorService_1 = require("../services/ambassadorService");
exports.ambassadorController = {
    async createAmbassador(req, res) {
        const data = req.body;
        const ambassador = await ambassadorService_1.ambassadorService.createAmbassador(data);
        res.status(201).json(ambassador);
    },
    async getAmbassadors(req, res) {
        const filters = {
            collegeId: req.query.collegeId,
            status: req.query.status,
            search: req.query.search,
            page: req.query.page ? parseInt(req.query.page) : undefined,
            limit: req.query.limit ? parseInt(req.query.limit) : undefined,
        };
        const result = await ambassadorService_1.ambassadorService.getAmbassadors(filters);
        res.json(result);
    },
    async getAmbassadorById(req, res) {
        const { id } = req.params;
        const ambassador = await ambassadorService_1.ambassadorService.getAmbassadorById(id);
        res.json(ambassador);
    },
    async updateAmbassador(req, res) {
        const { id } = req.params;
        const data = req.body;
        const ambassador = await ambassadorService_1.ambassadorService.updateAmbassador(id, data);
        res.json(ambassador);
    },
    async deleteAmbassador(req, res) {
        const { id } = req.params;
        const result = await ambassadorService_1.ambassadorService.deleteAmbassador(id);
        res.json(result);
    },
    async getAmbassadorAnalytics(req, res) {
        const ambassadorId = req.user.role === 'AMBASSADOR'
            ? req.user.ambassadorId
            : req.params.id;
        const campaignId = req.query.campaignId;
        const analytics = await ambassadorService_1.ambassadorService.getAmbassadorAnalytics(ambassadorId, campaignId);
        res.json(analytics);
    },
    async getLeaderboard(req, res) {
        const campaignId = req.query.campaignId;
        const leaderboard = await ambassadorService_1.ambassadorService.getLeaderboard(campaignId);
        res.json(leaderboard);
    }
};
