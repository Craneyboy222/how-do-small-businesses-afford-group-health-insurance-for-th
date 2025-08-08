import { Request, Response, NextFunction } from 'express';
import { User } from '../models/User';

class AdminService {
  async getAllUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await User.findAll();
      res.json(users);
    } catch (error) {
      next(error);
    }
  }

  async updateUserRole(req: Request, res: Response, next: NextFunction) {
    const { userId, role } = req.body;
    try {
      if (!['employee', 'admin'].includes(role)) {
        return res.status(400).json({ message: 'Invalid role' });
      }
      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      user.role = role;
      await user.save();
      res.json({ message: 'User role updated' });
    } catch (error) {
      next(error);
    }
  }
}

export default new AdminService();