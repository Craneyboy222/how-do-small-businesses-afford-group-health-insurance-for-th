import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { User, InsurancePlan, Document } from '../models';
import { verifyAdmin } from '../middleware/auth';
import logger from '../middleware/logger';

const router = express.Router();

// Middleware for error handling
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Middleware for request validation
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /admin/users - Retrieve all users
router.get('/users', verifyAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// POST /admin/users - Create a new user
router.post('/users', [
  verifyAdmin,
  body('name').isString().notEmpty(),
  body('email').isEmail(),
  body('role').isIn(['employee', 'admin']),
  body('password').isLength({ min: 6 })
], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, role, password } = req.body;
    const passwordHash = await User.hashPassword(password);
    const newUser = await User.create({ name, email, role, password_hash: passwordHash });
    res.status(201).json(newUser);
  } catch (err) {
    next(err);
  }
});

// GET /admin/insurance-plans - Retrieve all insurance plans
router.get('/insurance-plans', verifyAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const plans = await InsurancePlan.findAll();
    res.json(plans);
  } catch (err) {
    next(err);
  }
});

// POST /admin/insurance-plans - Add a new insurance plan
router.post('/insurance-plans', [
  verifyAdmin,
  body('name').isString().notEmpty(),
  body('type').isIn(['PPO', 'HDHP']),
  body('monthly_cost').isFloat({ gt: 0 }),
  body('coverage_details').isString().notEmpty()
], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, type, monthly_cost, coverage_details } = req.body;
    const newPlan = await InsurancePlan.create({ name, type, monthly_cost, coverage_details });
    res.status(201).json(newPlan);
  } catch (err) {
    next(err);
  }
});

// GET /admin/documents/:userId - Retrieve documents for a specific user
router.get('/documents/:userId', [
  verifyAdmin,
  param('userId').isInt()
], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.params;
    const documents = await Document.findAll({ where: { user_id: userId } });
    res.json(documents);
  } catch (err) {
    next(err);
  }
});

// Error handling middleware
router.use(errorHandler);

export default router;
