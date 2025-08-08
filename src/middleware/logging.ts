import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

const loggingMiddleware = morgan('combined');

export default loggingMiddleware;