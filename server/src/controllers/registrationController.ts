import { Request, Response } from 'express';
import { registrationService } from '../services/registrationService';

export const registrationController = {
  async createRegistration(req: Request, res: Response) {
    const data = req.body;
    const registration = await registrationService.createRegistration(data);
    res.status(201).json(registration);
  },

  async getRegistrations(req: Request, res: Response) {
    const filters = {
      campaignId: req.query.campaignId as string,
      collegeId: req.query.collegeId as string,
      ambassadorId: req.query.ambassadorId as string,
      source: req.query.source as string,
      status: req.query.status as string,
      search: req.query.search as string,
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
    };
    const result = await registrationService.getRegistrations(filters);
    res.json(result);
  },

  async getRegistrationById(req: Request, res: Response) {
    const { id } = req.params;
    const registration = await registrationService.getRegistrationById(id);
    res.json(registration);
  },

  async updateRegistrationStatus(req: Request, res: Response) {
    const { id } = req.params;
    const { status } = req.body;
    const registration = await registrationService.updateRegistrationStatus(id, status);
    res.json(registration);
  },

  async getRegistrationStats(req: Request, res: Response) {
    const campaignId = req.query.campaignId as string;
    const stats = await registrationService.getRegistrationStats(campaignId);
    res.json(stats);
  }
};
