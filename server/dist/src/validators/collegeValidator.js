"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCollegeSchema = exports.createCollegeSchema = void 0;
const zod_1 = require("zod");
exports.createCollegeSchema = zod_1.z.object({
    name: zod_1.z.string().min(2, 'College name must be at least 2 characters'),
    location: zod_1.z.string().optional(),
    state: zod_1.z.string().optional(),
});
exports.updateCollegeSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).optional(),
    location: zod_1.z.string().optional(),
    state: zod_1.z.string().optional(),
});
