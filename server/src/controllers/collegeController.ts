import { Request, Response } from 'express';
import { collegeService } from '../services/collegeService';

export const collegeController = {
  async createCollege(req: Request, res: Response) {
    const data = req.body;
    const college = await collegeService.createCollege(data);
    res.status(201).json(college);
  },

  async getColleges(req: Request, res: Response) {
    const filters = {
      search: req.query.search as string,
      state: req.query.state as string,
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
    };
    const result = await collegeService.getColleges(filters);
    res.json(result);
  },

  async getCollegeById(req: Request, res: Response) {
    const { id } = req.params;
    const college = await collegeService.getCollegeById(id);
    res.json(college);
  },

  async updateCollege(req: Request, res: Response) {
    const { id } = req.params;
    const data = req.body;
    const college = await collegeService.updateCollege(id, data);
    res.json(college);
  },

  async deleteCollege(req: Request, res: Response) {
    const { id } = req.params;
    const result = await collegeService.deleteCollege(id);
    res.json(result);
  },

  async getCollegeAnalytics(req: Request, res: Response) {
    const { id } = req.params;
    const campaignId = req.query.campaignId as string;
    const analytics = await collegeService.getCollegeAnalytics(id, campaignId);
    res.json(analytics);
  }
};
