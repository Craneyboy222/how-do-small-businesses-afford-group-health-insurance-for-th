import { Request, Response } from 'express';
import { User } from '../models/User';
import { InsurancePlan } from '../models/InsurancePlan';

export const getAnalyticsDashboard = async (req: Request, res: Response) => {
  try {
    const usersCount = await User.count();
    const plansCount = await InsurancePlan.count();
    res.status(200).json({ usersCount, plansCount });
  } catch (error) {
    console.error('Error fetching analytics data:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};