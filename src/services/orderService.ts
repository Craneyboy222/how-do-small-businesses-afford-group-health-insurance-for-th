import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { z } from 'zod';
import jwt from 'jsonwebtoken';
import { logger } from '../utils/logger';

// Database Pool
const pool = new Pool();

// Order Schema Validation
const orderSchema = z.object({
  userId: z.number(),
  planId: z.number(),
  startDate: z.string().refine(date => !isNaN(Date.parse(date)), {
    message: 'Invalid start date',
  }),
  endDate: z.string().refine(date => !isNaN(Date.parse(date)), {
    message: 'Invalid end date',
  }),
});

// Middleware for authentication and authorization
const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers['authorization'];
  if (!token) {
    return res.status(401).json({ message: 'Access denied, no token provided' });
  }

  jwt.verify(token, process.env.JWT_SECRET as string, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }
    req.body.user = decoded;
    next();
  });
};

// Create an Order
export const createOrder = async (req: Request, res: Response) => {
  try {
    const orderData = orderSchema.parse(req.body);
    const { userId, planId, startDate, endDate } = orderData;

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const insertOrderQuery = 
        'INSERT INTO UserPlans (user_id, plan_id, start_date, end_date) VALUES ($1, $2, $3, $4) RETURNING *';
      const result = await client.query(insertOrderQuery, [userId, planId, startDate, endDate]);

      await client.query('COMMIT');
      res.status(201).json({ order: result.rows[0] });
    } catch (error) {
      await client.query('ROLLBACK');
      logger.error('Error creating order', error);
      res.status(500).json({ message: 'Internal server error' });
    } finally {
      client.release();
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Validation error', errors: error.errors });
    }
    logger.error('Unexpected error', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Retrieve Orders for a User
export const getUserOrders = async (req: Request, res: Response) => {
  const userId = parseInt(req.params.userId, 10);
  if (isNaN(userId)) {
    return res.status(400).json({ message: 'User ID must be a valid number' });
  }

  try {
    const result = await pool.query('SELECT * FROM UserPlans WHERE user_id = $1', [userId]);
    res.status(200).json({ orders: result.rows });
  } catch (error) {
    logger.error('Error retrieving user orders', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const orderService = {
  authenticate,
  createOrder,
  getUserOrders,
};