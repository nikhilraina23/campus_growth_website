import { Request, Response } from 'express';
import { ambassadorService } from '../services/ambassadorService';

export const ambassadorController = {
  async createAmbassador(req: Request, res: Response) {
    const data = req.body;
    const ambassador = await ambassadorService.createAmbassador(data);
    res.status(201).json(ambassador);
  },

  async getAmbassadors(req: Request, res: Response) {
    const filters = {
      collegeId: req.query.collegeId as string,
      status: req.query.status as string,
      search: req.query.search as string,
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
    };
    const result = await ambassadorService.getAmbassadors(filters);
    res.json(result);
  },

  async getAmbassadorById(req: Request, res: Response) {
    const { id } = req.params;
    const ambassador = await ambassadorService.getAmbassadorById(id);
    res.json(ambassador);
  },

  async updateAmbassador(req: Request, res: Response) {
    const { id } = req.params;
    const data = req.body;
    const ambassador = await ambassadorService.updateAmbassador(id, data);
    res.json(ambassador);
  },

  async deleteAmbassador(req: Request, res: Response) {
    const { id } = req.params;
    const result = await ambassadorService.deleteAmbassador(id);
    res.json(result);
  },

  async getAmbassadorAnalytics(req: any, res: Response) {
    const ambassadorId = req.user.role === 'AMBASSADOR' 
      ? req.user.ambassadorId 
      : req.params.id;
    const campaignId = req.query.campaignId as string;
    const analytics = await ambassadorService.getAmbassadorAnalytics(ambassadorId, campaignId);
    res.json(analytics);
  },

  async getLeaderboard(req: Request, res: Response) {
    const campaignId = req.query.campaignId as string;
    const leaderboard = await ambassadorService.getLeaderboard(campaignId);
    res.json(leaderboard);
  }
};
