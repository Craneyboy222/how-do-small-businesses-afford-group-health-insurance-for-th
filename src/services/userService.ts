import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { body, validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT)
});

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// TypeScript types
interface User {
  id: number;
  name: string;
  email: string;
  role: 'employee' | 'admin';
  password_hash: string;
}

// Middleware to validate user input
export const validate = (method: string) => {
  switch (method) {
    case 'createUser': {
      return [
        body('name').exists().isString(),
        body('email').exists().isEmail(),
        body('role').exists().isIn(['employee', 'admin']),
        body('password').exists().isLength({ min: 6 })
      ];
    }
  }
};

// User registration
export const createUser = async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, role, password } = req.body;

  try {
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const result = await pool.query(
      'INSERT INTO Users (name, email, role, password_hash) VALUES ($1, $2, $3, $4) RETURNING id',
      [name, email, role, password_hash]
    );

    const user: User = result.rows[0];

    res.status(201).json({ id: user.id, message: 'User created successfully' });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// User authentication
export const authenticateUser = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query('SELECT * FROM Users WHERE email = $1', [email]);
    const user: User = result.rows[0];

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (error) {
    console.error('Error during authentication:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Middleware to verify JWT token
export const authorize = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers['authorization'];
    if (!token) {
      return res.status(403).json({ message: 'No token provided' });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded: any) => {
      if (err) {
        return res.status(500).json({ message: 'Failed to authenticate token' });
      }

      if (!roles.includes(decoded.role)) {
        return res.status(403).json({ message: 'Insufficient permissions' });
      }

      req.body.userId = decoded.id;
      next();
    });
  };
};