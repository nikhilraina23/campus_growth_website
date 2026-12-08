import { Request, Response } from 'express';
import { campaignService } from '../services/campaignService';

export const campaignController = {
  async createCampaign(req: Request, res: Response) {
    const data = req.body;
    const campaign = await campaignService.createCampaign(data);
    res.status(201).json(campaign);
  },

  async getCampaigns(req: Request, res: Response) {
    const filters = {
      status: req.query.status as string,
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
    };
    const result = await campaignService.getCampaigns(filters);
    res.json(result);
  },

  async getCampaignById(req: Request, res: Response) {
    const { id } = req.params;
    const campaign = await campaignService.getCampaignById(id);
    res.json(campaign);
  },

  async updateCampaign(req: Request, res: Response) {
    const { id } = req.params;
    const data = req.body;
    const campaign = await campaignService.updateCampaign(id, data);
    res.json(campaign);
  },

  async deleteCampaign(req: Request, res: Response) {
    const { id } = req.params;
    const result = await campaignService.deleteCampaign(id);
    res.json(result);
  },

  async getActiveCampaign(req: Request, res: Response) {
    const campaign = await campaignService.getActiveCampaign();
    res.json(campaign);
  },

  async getCampaignAnalytics(req: Request, res: Response) {
    const { id } = req.params;
    const analytics = await campaignService.getCampaignAnalytics(id);
    res.json(analytics);
  }
};
