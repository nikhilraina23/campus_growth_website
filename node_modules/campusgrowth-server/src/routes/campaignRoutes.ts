import { Router } from 'express';
import { campaignController } from '../controllers/campaignController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createCampaignSchema, updateCampaignSchema } from '../validators/campaignValidator';

const router = Router();

router.post('/', authenticate, authorize('ADMIN'), validate(createCampaignSchema), campaignController.createCampaign);
router.get('/', authenticate, authorize('ADMIN'), campaignController.getCampaigns);
router.get('/active', campaignController.getActiveCampaign);
router.get('/:id', authenticate, authorize('ADMIN'), campaignController.getCampaignById);
router.get('/:id/analytics', authenticate, authorize('ADMIN'), campaignController.getCampaignAnalytics);
router.patch('/:id', authenticate, authorize('ADMIN'), validate(updateCampaignSchema), campaignController.updateCampaign);
router.delete('/:id', authenticate, authorize('ADMIN'), campaignController.deleteCampaign);

export default router;
