import { Router } from 'express';
import { collegeController } from '../controllers/collegeController';
import { authenticate, authorize } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { createCollegeSchema, updateCollegeSchema } from '../validators/collegeValidator';

const router = Router();

router.post('/', authenticate, authorize('ADMIN'), validate(createCollegeSchema), collegeController.createCollege);
router.get('/', authenticate, authorize('ADMIN'), collegeController.getColleges);
router.get('/:id', authenticate, authorize('ADMIN'), collegeController.getCollegeById);
router.get('/:id/analytics', authenticate, authorize('ADMIN'), collegeController.getCollegeAnalytics);
router.patch('/:id', authenticate, authorize('ADMIN'), validate(updateCollegeSchema), collegeController.updateCollege);
router.delete('/:id', authenticate, authorize('ADMIN'), collegeController.deleteCollege);

export default router;
