import { Request } from 'express';

export const logSecurityEvent = (req: Request, event: string) => {
  console.log(`[${new Date().toISOString()}] [${req.ip}] ${event}`);
  // Extend with logging to a file or external service if needed
};