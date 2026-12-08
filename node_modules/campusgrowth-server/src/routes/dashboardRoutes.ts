import { Router } from 'express';
import { dashboardController } from '../controllers/dashboardController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.get('/overview', authenticate, authorize('ADMIN'), dashboardController.getOverview);
router.get('/registrations/daily', authenticate, authorize('ADMIN'), dashboardController.getDailyRegistrations);
router.get('/channels', authenticate, authorize('ADMIN'), dashboardController.getChannelDistribution);
router.get('/colleges', authenticate, authorize('ADMIN'), dashboardController.getCollegePerformance);
router.get('/funnel', authenticate, authorize('ADMIN'), dashboardController.getRegistrationFunnel);

export default router;
