import { body, param } from 'express-validator';

export const userValidationRules = [
  body('name').isString().isLength({ min: 1 }),
  body('email').isEmail(),
  body('role').isIn(['employee', 'admin']),
  body('password').isString().isLength({ min: 8 })
];

export const planValidationRules = [
  body('name').isString().isLength({ min: 1 }),
  body('type').isIn(['PPO', 'HDHP']),
  body('monthly_cost').isFloat({ gt: 0 })
];