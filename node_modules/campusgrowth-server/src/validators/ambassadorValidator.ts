import { z } from 'zod';

export const createAmbassadorSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Invalid phone number'),
  collegeId: z.string().min(1, 'College is required'),
  referralCode: z.string().optional(),
});

export const updateAmbassadorSchema = z.object({
  name: z.string().min(2).optional(),
  phone: z.string().regex(/^[6-9]\d{9}$/).optional(),
  status: z.enum(['ACTIVE', 'INACTIVE', 'SUSPENDED']).optional(),
  collegeId: z.string().optional(),
});
