import helmet from 'helmet';
import { Request, Response, NextFunction } from 'express';
import xss from 'xss-clean';

export const securityMiddleware = [
  helmet(),
  xss(),
  (req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Content-Security-Policy', "default-src 'self'");
    next();
  }
];