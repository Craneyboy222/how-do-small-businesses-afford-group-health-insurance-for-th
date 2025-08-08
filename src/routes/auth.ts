import express, { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { promisify } from 'util';
import { User } from '../types/user';

const router = express.Router();
const pool = new Pool(); // Assume environment variables for connection
const jwtSecret = process.env.JWT_SECRET || 'your-secure-jwt-secret';
const jwtSign = promisify(jwt.sign);

// Registration Route
router.post(
  '/register',
  [
    body('name').isString().withMessage('Name must be a string'),
    body('email').isEmail().withMessage('Must be a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    body('role').isIn(['employee', 'admin']).withMessage('Invalid role'),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, role } = req.body;

    try {
      const client = await pool.connect();
      const queryText = 'SELECT * FROM Users WHERE email = $1';
      const result = await client.query(queryText, [email]);

      if (result.rows.length > 0) {
        client.release();
        return res.status(400).json({ message: 'Email already registered' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const insertQuery = 'INSERT INTO Users (name, email, role, password_hash) VALUES ($1, $2, $3, $4) RETURNING *';
      const newUser = await client.query(insertQuery, [name, email, role, hashedPassword]);

      client.release();
      res.status(201).json({ user: newUser.rows[0] });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Login Route
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Must be a valid email'),
    body('password').isString().withMessage('Password is required'),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      const client = await pool.connect();
      const queryText = 'SELECT * FROM Users WHERE email = $1';
      const result = await client.query(queryText, [email]);

      if (result.rows.length === 0) {
        client.release();
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const user: User = result.rows[0];
      const isPasswordValid = await bcrypt.compare(password, user.password_hash);

      if (!isPasswordValid) {
        client.release();
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const token = await jwtSign({ id: user.id, role: user.role }, jwtSecret, { expiresIn: '1h' });
      client.release();
      res.json({ token });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

export default router;
