import { z } from 'zod';

export const createCollegeSchema = z.object({
  name: z.string().min(2, 'College name must be at least 2 characters'),
  location: z.string().optional(),
  state: z.string().optional(),
});

export const updateCollegeSchema = z.object({
  name: z.string().min(2).optional(),
  location: z.string().optional(),
  state: z.string().optional(),
});
