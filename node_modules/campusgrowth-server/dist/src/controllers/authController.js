"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const authService_1 = require("../services/authService");
exports.authController = {
    async login(req, res) {
        const { email, password } = req.body;
        const result = await authService_1.authService.login(email, password);
        res.json(result);
    },
    async register(req, res) {
        const data = req.body;
        const result = await authService_1.authService.register(data);
        res.status(201).json(result);
    },
    async getMe(req, res) {
        const user = await authService_1.authService.getMe(req.user.id);
        res.json(user);
    },
    async logout(req, res) {
        res.json({ message: 'Logged out successfully' });
    },
    async forgotPassword(req, res) {
        const { email } = req.body;
        // In production, send email with reset link
        res.json({ message: 'Password reset link sent to email if account exists' });
    }
};
