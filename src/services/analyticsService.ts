import { Request, Response, NextFunction } from 'express';
import { Analytics } from '../models/Analytics';

class AnalyticsService {
  async trackUserActivity(userId: number, action: string) {
    try {
      await Analytics.create({ userId, action, timestamp: new Date() });
    } catch (error) {
      console.error('Error tracking user activity:', error);
    }
  }

  async getUserAnalytics(req: Request, res: Response, next: NextFunction) {
    const { userId } = req.params;
    try {
      const analytics = await Analytics.findAll({ where: { userId } });
      res.json(analytics);
    } catch (error) {
      next(error);
    }
  }
}

export default new AnalyticsService();