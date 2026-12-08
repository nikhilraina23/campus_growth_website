"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registrationController = void 0;
const registrationService_1 = require("../services/registrationService");
exports.registrationController = {
    async createRegistration(req, res) {
        const data = req.body;
        const registration = await registrationService_1.registrationService.createRegistration(data);
        res.status(201).json(registration);
    },
    async getRegistrations(req, res) {
        const filters = {
            campaignId: req.query.campaignId,
            collegeId: req.query.collegeId,
            ambassadorId: req.query.ambassadorId,
            source: req.query.source,
            status: req.query.status,
            search: req.query.search,
            page: req.query.page ? parseInt(req.query.page) : undefined,
            limit: req.query.limit ? parseInt(req.query.limit) : undefined,
        };
        const result = await registrationService_1.registrationService.getRegistrations(filters);
        res.json(result);
    },
    async getRegistrationById(req, res) {
        const { id } = req.params;
        const registration = await registrationService_1.registrationService.getRegistrationById(id);
        res.json(registration);
    },
    async updateRegistrationStatus(req, res) {
        const { id } = req.params;
        const { status } = req.body;
        const registration = await registrationService_1.registrationService.updateRegistrationStatus(id, status);
        res.json(registration);
    },
    async getRegistrationStats(req, res) {
        const campaignId = req.query.campaignId;
        const stats = await registrationService_1.registrationService.getRegistrationStats(campaignId);
        res.json(stats);
    }
};
