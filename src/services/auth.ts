import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../types/auth';
import { JWT_SECRET } from '../config/security';

export const hashPassword = async (password: string): Promise<string> => {
  return await bcrypt.hash(password, 12);
};

export const validatePassword = async (password: string, hash: string): Promise<boolean> => {
  return await bcrypt.compare(password, hash);
};

export const generateToken = (user: User): string => {
  return jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
};

export const getUserById = async (id: number): Promise<User | null> => {
  // Implement your data fetching logic here
  return null;
};