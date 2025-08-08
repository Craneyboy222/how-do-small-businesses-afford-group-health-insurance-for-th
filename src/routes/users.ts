import express, { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { body, validationResult } from 'express-validator';
import { User } from '../models/User';
import { authenticateJWT, authorizeRoles } from '../middleware/auth';

const router = express.Router();

// Middleware for error handling
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
};

// POST /api/users/register - Register a new user
router.post('/register',
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('role').isIn(['employee', 'admin']),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password, name, role } = req.body;
      const passwordHash = await bcrypt.hash(password, 10);

      const newUser = await User.create({ email, password_hash: passwordHash, name, role });
      res.status(201).json({ message: 'User registered successfully', userId: newUser.id });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/users/login - Authenticate user and return JWT
router.post('/login',
  body('email').isEmail(),
  body('password').exists(),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });

      if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET!, { expiresIn: '1h' });
      res.json({ token });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/users - Retrieve all users (Admin only)
router.get('/', authenticateJWT, authorizeRoles(['admin']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// Apply error handler middleware
router.use(errorHandler);

export default router;
