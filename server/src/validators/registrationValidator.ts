import { z } from 'zod';

export const registrationSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Invalid phone number'),
  collegeName: z.string().min(2, 'College name is required'),
  branch: z.enum(['CSE', 'IT', 'AIML', 'AIDS', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Other']),
  academicYear: z.string().min(1, 'Academic year is required'),
  graduationYear: z.number().int().min(2024).max(2030, 'Invalid graduation year'),
  referralCode: z.string().optional(),
  source: z.enum(['whatsapp', 'instagram', 'email', 'college_clubs', 'campus_ambassadors', 'direct', 'other']).default('direct'),
});

export const registrationUpdateSchema = z.object({
  status: z.enum(['PENDING', 'VERIFIED', 'REJECTED']),
});
