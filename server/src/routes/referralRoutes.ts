import { Router } from 'express';
import { referralController } from '../controllers/referralController';
import { apiLimiter } from '../middleware/rateLimit';

const router = Router();

router.get('/validate/:code', apiLimiter, referralController.validateReferralCode);
router.post('/:code/click', apiLimiter, referralController.trackReferralClick);
router.post('/:code/form-start', apiLimiter, referralController.trackFormStart);
router.get('/analytics', referralController.getReferralAnalytics);

export default router;
