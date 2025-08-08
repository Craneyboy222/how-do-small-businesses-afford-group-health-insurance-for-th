import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { Product, User } from '../types';
import { logger } from '../utils/logger';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Middleware for authentication and authorization
export const authenticateJWT = (req: Request, res: Response, next: NextFunction): void => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    logger.error('No token provided');
    return res.status(403).json({ message: 'Forbidden' });
  }
  jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
    if (err) {
      logger.error('Token verification failed');
      return res.status(403).json({ message: 'Forbidden' });
    }
    req.user = user;
    next();
  });
};

// Retrieve all products
export const getAllProducts = async (req: Request, res: Response): Promise<Response> => {
  try {
    const result = await pool.query('SELECT * FROM InsurancePlans');
    return res.status(200).json(result.rows);
  } catch (error) {
    logger.error('Error retrieving products: ', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Add a new product
export const addProduct = async (req: Request, res: Response): Promise<Response> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.warn('Validation errors: ', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, type, monthly_cost, coverage_details } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO InsurancePlans (name, type, monthly_cost, coverage_details) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, type, monthly_cost, coverage_details]
    );
    logger.info('Product added: ', result.rows[0]);
    return res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error('Error adding product: ', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Retrieve product by ID
export const getProductById = async (req: Request, res: Response): Promise<Response> => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM InsurancePlans WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      logger.warn('Product not found: ', id);
      return res.status(404).json({ message: 'Product not found' });
    }
    return res.status(200).json(result.rows[0]);
  } catch (error) {
    logger.error('Error retrieving product: ', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Update product details
export const updateProduct = async (req: Request, res: Response): Promise<Response> => {
  const { id } = req.params;
  const { name, type, monthly_cost, coverage_details } = req.body;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.warn('Validation errors: ', errors.array());
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const result = await pool.query(
      'UPDATE InsurancePlans SET name = $1, type = $2, monthly_cost = $3, coverage_details = $4 WHERE id = $5 RETURNING *',
      [name, type, monthly_cost, coverage_details, id]
    );
    if (result.rows.length === 0) {
      logger.warn('Product not found for update: ', id);
      return res.status(404).json({ message: 'Product not found' });
    }
    logger.info('Product updated: ', result.rows[0]);
    return res.status(200).json(result.rows[0]);
  } catch (error) {
    logger.error('Error updating product: ', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};

// Delete product
export const deleteProduct = async (req: Request, res: Response): Promise<Response> => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM InsurancePlans WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) {
      logger.warn('Product not found for deletion: ', id);
      return res.status(404).json({ message: 'Product not found' });
    }
    logger.info('Product deleted: ', result.rows[0]);
    return res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    logger.error('Error deleting product: ', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
};
