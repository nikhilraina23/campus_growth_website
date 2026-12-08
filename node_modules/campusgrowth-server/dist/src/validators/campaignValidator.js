"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCampaignSchema = exports.createCampaignSchema = void 0;
const zod_1 = require("zod");
exports.createCampaignSchema = zod_1.z.object({
    name: zod_1.z.string().min(2, 'Campaign name must be at least 2 characters'),
    description: zod_1.z.string().optional(),
    targetRegistrations: zod_1.z.number().int().min(1, 'Target must be at least 1'),
    totalBudget: zod_1.z.number().min(0, 'Budget must be positive'),
    startDate: zod_1.z.string().or(zod_1.z.date()),
    endDate: zod_1.z.string().or(zod_1.z.date()),
    workshopDetails: zod_1.z.string().optional(),
    enforceCapacity: zod_1.z.boolean().optional(),
});
exports.updateCampaignSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).optional(),
    description: zod_1.z.string().optional(),
    targetRegistrations: zod_1.z.number().int().min(1).optional(),
    totalBudget: zod_1.z.number().min(0).optional(),
    startDate: zod_1.z.string().or(zod_1.z.date()).optional(),
    endDate: zod_1.z.string().or(zod_1.z.date()).optional(),
    status: zod_1.z.enum(['UPCOMING', 'ACTIVE', 'PAUSED', 'COMPLETED']).optional(),
    workshopDetails: zod_1.z.string().optional(),
    enforceCapacity: zod_1.z.boolean().optional(),
});
