"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registrationUpdateSchema = exports.registrationSchema = void 0;
const zod_1 = require("zod");
exports.registrationSchema = zod_1.z.object({
    fullName: zod_1.z.string().min(2, 'Full name must be at least 2 characters'),
    email: zod_1.z.string().email('Invalid email address'),
    phone: zod_1.z.string().regex(/^[6-9]\d{9}$/, 'Invalid phone number'),
    collegeName: zod_1.z.string().min(2, 'College name is required'),
    branch: zod_1.z.enum(['CSE', 'IT', 'AIML', 'AIDS', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Other']),
    academicYear: zod_1.z.string().min(1, 'Academic year is required'),
    graduationYear: zod_1.z.number().int().min(2024).max(2030, 'Invalid graduation year'),
    referralCode: zod_1.z.string().optional(),
    source: zod_1.z.enum(['whatsapp', 'instagram', 'email', 'college_clubs', 'campus_ambassadors', 'direct', 'other']).default('direct'),
});
exports.registrationUpdateSchema = zod_1.z.object({
    status: zod_1.z.enum(['PENDING', 'VERIFIED', 'REJECTED']),
});
