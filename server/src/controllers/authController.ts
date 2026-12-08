import { Request, Response } from 'express';
import { authService } from '../services/authService';
import { AppError } from '../middleware/errorHandler';

export const authController = {
  async login(req: Request, res: Response) {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    res.json(result);
  },

  async register(req: Request, res: Response) {
    const data = req.body;
    const result = await authService.register(data);
    res.status(201).json(result);
  },

  async getMe(req: any, res: Response) {
    const user = await authService.getMe(req.user.id);
    res.json(user);
  },

  async logout(req: Request, res: Response) {
    res.json({ message: 'Logged out successfully' });
  },

  async forgotPassword(req: Request, res: Response) {
    const { email } = req.body;
    // In production, send email with reset link
    res.json({ message: 'Password reset link sent to email if account exists' });
  }
};
