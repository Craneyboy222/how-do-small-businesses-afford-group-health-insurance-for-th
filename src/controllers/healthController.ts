import { Request, Response } from 'express';
import { InsurancePlan } from '../models/InsurancePlan';
import { validationResult } from 'express-validator';

export const getAllInsurancePlans = async (req: Request, res: Response) => {
  try {
    const plans = await InsurancePlan.findAll();
    res.status(200).json(plans);
  } catch (error) {
    console.error('Error fetching insurance plans:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const addInsurancePlan = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const { name, type, monthly_cost, coverage_details } = req.body;
    const newPlan = await InsurancePlan.create({ name, type, monthly_cost, coverage_details });
    res.status(201).json(newPlan);
  } catch (error) {
    console.error('Error adding insurance plan:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};