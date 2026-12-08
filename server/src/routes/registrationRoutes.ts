import { Router } from 'express';
import { registrationController } from '../controllers/registrationController';
import { authenticate, authorize } from '../middleware/auth';
import { apiLimiter } from '../middleware/rateLimit';
import { validate } from '../middleware/validation';
import { registrationSchema, registrationUpdateSchema } from '../validators/registrationValidator';

const router = Router();

router.post('/', apiLimiter, validate(registrationSchema), registrationController.createRegistration);
router.get('/', authenticate, authorize('ADMIN'), registrationController.getRegistrations);
router.get('/stats', authenticate, authorize('ADMIN'), registrationController.getRegistrationStats);
router.get('/:id', authenticate, authorize('ADMIN'), registrationController.getRegistrationById);
router.patch('/:id', authenticate, authorize('ADMIN'), validate(registrationUpdateSchema), registrationController.updateRegistrationStatus);

export default router;
