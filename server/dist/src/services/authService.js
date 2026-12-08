"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const database_1 = __importDefault(require("../config/database"));
const config_1 = require("../config");
const errorHandler_1 = require("../middleware/errorHandler");
function signAuthToken(payload) {
    return jsonwebtoken_1.default.sign(payload, config_1.config.jwtSecret, {
        expiresIn: config_1.config.jwtExpiresIn,
    });
}
exports.authService = {
    async login(email, password) {
        const user = await database_1.default.user.findUnique({
            where: { email },
            include: { ambassador: true, profile: true }
        });
        if (!user) {
            throw new errorHandler_1.AppError('Invalid credentials', 401);
        }
        const isValidPassword = await bcrypt_1.default.compare(password, user.passwordHash);
        if (!isValidPassword) {
            throw new errorHandler_1.AppError('Invalid credentials', 401);
        }
        const token = signAuthToken({
            id: user.id,
            email: user.email,
            role: user.role,
        });
        return {
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                fullName: user.profile?.fullName,
                ambassadorId: user.ambassador?.id
            }
        };
    },
    async register(data) {
        const existingUser = await database_1.default.user.findUnique({
            where: { email: data.email }
        });
        if (existingUser) {
            throw new errorHandler_1.AppError('Email already registered', 409);
        }
        const passwordHash = await bcrypt_1.default.hash(data.password, 10);
        const user = await database_1.default.user.create({
            data: {
                email: data.email,
                passwordHash,
                role: data.role || 'STUDENT',
                profile: data.fullName ? {
                    create: { fullName: data.fullName }
                } : undefined
            },
            include: { profile: true }
        });
        const token = signAuthToken({
            id: user.id,
            email: user.email,
            role: user.role,
        });
        return {
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                fullName: user.profile?.fullName
            }
        };
    },
    async getMe(userId) {
        const user = await database_1.default.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                role: true,
                createdAt: true,
                profile: {
                    select: {
                        fullName: true,
                        phone: true,
                        college: {
                            select: { name: true }
                        }
                    }
                },
                ambassador: {
                    select: {
                        id: true,
                        name: true,
                        referralCode: true,
                        status: true,
                        college: {
                            select: { name: true }
                        }
                    }
                }
            }
        });
        if (!user) {
            throw new errorHandler_1.AppError('User not found', 404);
        }
        return user;
    }
};
