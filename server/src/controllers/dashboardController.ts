import { Request, Response } from 'express';
import { dashboardService } from '../services/dashboardService';

export const dashboardController = {
  async getOverview(req: Request, res: Response) {
    const campaignId = req.query.campaignId as string;
    const overview = await dashboardService.getOverview(campaignId);
    res.json(overview);
  },

  async getDailyRegistrations(req: Request, res: Response) {
    const campaignId = req.query.campaignId as string;
    const days = req.query.days ? parseInt(req.query.days as string) : 7;
    const data = await dashboardService.getDailyRegistrations(campaignId, days);
    res.json(data);
  },

  async getChannelDistribution(req: Request, res: Response) {
    const campaignId = req.query.campaignId as string;
    const distribution = await dashboardService.getChannelDistribution(campaignId);
    res.json(distribution);
  },

  async getCollegePerformance(req: Request, res: Response) {
    const campaignId = req.query.campaignId as string;
    const performance = await dashboardService.getCollegePerformance(campaignId);
    res.json(performance);
  },

  async getRegistrationFunnel(req: Request, res: Response) {
    const campaignId = req.query.campaignId as string;
    const funnel = await dashboardService.getRegistrationFunnel(campaignId);
    res.json(funnel);
  }
};
