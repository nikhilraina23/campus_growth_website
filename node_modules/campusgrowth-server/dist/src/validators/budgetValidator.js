"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateExpenseSchema = exports.createExpenseSchema = void 0;
const zod_1 = require("zod");
exports.createExpenseSchema = zod_1.z.object({
    campaignId: zod_1.z.string().min(1, 'Campaign is required'),
    category: zod_1.z.string().min(1, 'Category is required'),
    description: zod_1.z.string().min(1, 'Description is required'),
    amount: zod_1.z.number().min(0, 'Amount must be positive'),
    expenseDate: zod_1.z.string().or(zod_1.z.date()),
});
exports.updateExpenseSchema = zod_1.z.object({
    category: zod_1.z.string().min(1).optional(),
    description: zod_1.z.string().min(1).optional(),
    amount: zod_1.z.number().min(0).optional(),
    expenseDate: zod_1.z.string().or(zod_1.z.date()).optional(),
});
