import express from 'express';
import compression from 'compression';
import { cacheMiddleware } from '../services/cache';

const app = express();

// Use Gzip compression for responses
app.use(compression());

// Use cache middleware
app.use(cacheMiddleware);

// Middleware for logging response times
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`Request to ${req.path} took ${duration}ms`);
  });
  next();
});