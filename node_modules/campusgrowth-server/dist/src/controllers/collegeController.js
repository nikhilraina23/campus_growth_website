"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.collegeController = void 0;
const collegeService_1 = require("../services/collegeService");
exports.collegeController = {
    async createCollege(req, res) {
        const data = req.body;
        const college = await collegeService_1.collegeService.createCollege(data);
        res.status(201).json(college);
    },
    async getColleges(req, res) {
        const filters = {
            search: req.query.search,
            state: req.query.state,
            page: req.query.page ? parseInt(req.query.page) : undefined,
            limit: req.query.limit ? parseInt(req.query.limit) : undefined,
        };
        const result = await collegeService_1.collegeService.getColleges(filters);
        res.json(result);
    },
    async getCollegeById(req, res) {
        const { id } = req.params;
        const college = await collegeService_1.collegeService.getCollegeById(id);
        res.json(college);
    },
    async updateCollege(req, res) {
        const { id } = req.params;
        const data = req.body;
        const college = await collegeService_1.collegeService.updateCollege(id, data);
        res.json(college);
    },
    async deleteCollege(req, res) {
        const { id } = req.params;
        const result = await collegeService_1.collegeService.deleteCollege(id);
        res.json(result);
    },
    async getCollegeAnalytics(req, res) {
        const { id } = req.params;
        const campaignId = req.query.campaignId;
        const analytics = await collegeService_1.collegeService.getCollegeAnalytics(id, campaignId);
        res.json(analytics);
    }
};
