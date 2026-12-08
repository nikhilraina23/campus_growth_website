import { Router } from 'express';
import { ambassadorController } from '../controllers/ambassadorController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createAmbassadorSchema, updateAmbassadorSchema } from '../validators/ambassadorValidator';

const router = Router();

router.post('/', authenticate, authorize('ADMIN'), validate(createAmbassadorSchema), ambassadorController.createAmbassador);
router.get('/', authenticate, authorize('ADMIN'), ambassadorController.getAmbassadors);
router.get('/leaderboard', authenticate, ambassadorController.getLeaderboard);
router.get('/me/analytics', authenticate, authorize('AMBASSADOR'), ambassadorController.getAmbassadorAnalytics);
router.get('/:id', authenticate, authorize('ADMIN'), ambassadorController.getAmbassadorById);
router.patch('/:id', authenticate, authorize('ADMIN'), validate(updateAmbassadorSchema), ambassadorController.updateAmbassador);
router.delete('/:id', authenticate, authorize('ADMIN'), ambassadorController.deleteAmbassador);

export default router;
