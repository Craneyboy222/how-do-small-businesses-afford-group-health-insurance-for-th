import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { logger } from '../utils/logger';
import { User } from '../types/user';

const pool = new Pool();

const SECRET_KEY = process.env.JWT_SECRET || 'your-secret-key';

// Function to register a new user
export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !['employee', 'admin'].includes(role)) {
      return res.status(400).json({ error: 'Invalid input' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const client = await pool.connect();
    try {
      const result = await client.query('INSERT INTO Users (name, email, role, password_hash) VALUES ($1, $2, $3, $4) RETURNING id', [name, email, role, hashedPassword]);
      const userId = result.rows[0].id;

      const token = generateToken(userId, role);
      res.status(201).json({ token });
    } finally {
      client.release();
    }
  } catch (error) {
    logger.error('Error registering user:', error);
    next(error);
  }
};

// Function to authenticate a user
export const authenticateUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Invalid input' });
    }

    const client = await pool.connect();
    try {
      const result = await client.query('SELECT id, role, password_hash FROM Users WHERE email = $1', [email]);
      if (result.rowCount === 0) {
        return res.status(401).json({ error: 'User not found' });
      }

      const user: User = result.rows[0];
      const isValidPassword = await bcrypt.compare(password, user.password_hash);

      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = generateToken(user.id, user.role);
      res.json({ token });
    } finally {
      client.release();
    }
  } catch (error) {
    logger.error('Error authenticating user:', error);
    next(error);
  }
};

// Function to generate a JWT
const generateToken = (userId: number, role: string) => {
  return jwt.sign({ userId, role }, SECRET_KEY, { expiresIn: '1h' });
};

// Middleware to verify JWT
export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(403).json({ error: 'No token provided' });
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(401).json({ error: 'Failed to authenticate token' });
    }

    // @ts-ignore
    req.userId = decoded.userId;
    // @ts-ignore
    req.userRole = decoded.role;
    next();
  });
};
