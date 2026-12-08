import { Request, Response } from 'express';
import { referralService } from '../services/referralService';

export const referralController = {
  async validateReferralCode(req: Request, res: Response) {
    const { code } = req.params;
    const result = await referralService.validateReferralCode(code);
    res.json(result);
  },

  async trackReferralClick(req: Request, res: Response) {
    const { code } = req.params;
    const { visitorIdentifier, source } = req.body;
    
    // First validate the code to get ambassador info
    const validation = await referralService.validateReferralCode(code);
    
    // Get active campaign
    const prisma = require('../config/database').default;
    const campaign = await prisma.campaign.findFirst({
      where: { status: 'ACTIVE' }
    });

    if (!campaign) {
      return res.status(404).json({ error: 'No active campaign' });
    }

    const result = await referralService.trackReferralClick({
      ambassadorId: validation.ambassadorId,
      campaignId: campaign.id,
      visitorIdentifier,
      source: source || 'direct'
    });
    
    res.json(result);
  },

  async trackFormStart(req: Request, res: Response) {
    const { code } = req.params;
    const { visitorIdentifier, source } = req.body;
    
    const validation = await referralService.validateReferralCode(code);
    
    const prisma = require('../config/database').default;
    const campaign = await prisma.campaign.findFirst({
      where: { status: 'ACTIVE' }
    });

    if (!campaign) {
      return res.status(404).json({ error: 'No active campaign' });
    }

    const result = await referralService.trackFormStart({
      ambassadorId: validation.ambassadorId,
      campaignId: campaign.id,
      visitorIdentifier,
      source: source || 'direct'
    });
    
    res.json(result);
  },

  async getReferralAnalytics(req: Request, res: Response) {
    const campaignId = req.query.campaignId as string;
    const analytics = await referralService.getReferralAnalytics(campaignId);
    res.json(analytics);
  }
};
