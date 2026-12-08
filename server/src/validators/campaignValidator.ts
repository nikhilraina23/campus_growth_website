import { z } from 'zod';

export const createCampaignSchema = z.object({
  name: z.string().min(2, 'Campaign name must be at least 2 characters'),
  description: z.string().optional(),
  targetRegistrations: z.number().int().min(1, 'Target must be at least 1'),
  totalBudget: z.number().min(0, 'Budget must be positive'),
  startDate: z.string().or(z.date()),
  endDate: z.string().or(z.date()),
  workshopDetails: z.string().optional(),
  enforceCapacity: z.boolean().optional(),
});

export const updateCampaignSchema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().optional(),
  targetRegistrations: z.number().int().min(1).optional(),
  totalBudget: z.number().min(0).optional(),
  startDate: z.string().or(z.date()).optional(),
  endDate: z.string().or(z.date()).optional(),
  status: z.enum(['UPCOMING', 'ACTIVE', 'PAUSED', 'COMPLETED']).optional(),
  workshopDetails: z.string().optional(),
  enforceCapacity: z.boolean().optional(),
});
