"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAmbassadorSchema = exports.createAmbassadorSchema = void 0;
const zod_1 = require("zod");
exports.createAmbassadorSchema = zod_1.z.object({
    name: zod_1.z.string().min(2, 'Name must be at least 2 characters'),
    email: zod_1.z.string().email('Invalid email address'),
    phone: zod_1.z.string().regex(/^[6-9]\d{9}$/, 'Invalid phone number'),
    collegeId: zod_1.z.string().min(1, 'College is required'),
    referralCode: zod_1.z.string().optional(),
});
exports.updateAmbassadorSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).optional(),
    phone: zod_1.z.string().regex(/^[6-9]\d{9}$/).optional(),
    status: zod_1.z.enum(['ACTIVE', 'INACTIVE', 'SUSPENDED']).optional(),
    collegeId: zod_1.z.string().optional(),
});
