import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { ProductService } from '../services/ProductService';
import { logger } from '../utils/logger';

const router = express.Router();
const productService = new ProductService();

// Middleware for request validation
const validateProduct = [
  check('name').isString().isLength({ min: 1 }).withMessage('Name is required'),
  check('type').isIn(['PPO', 'HDHP']).withMessage('Invalid insurance plan type'),
  check('monthly_cost').isDecimal().withMessage('Monthly cost must be a decimal number'),
];

// Error handling middleware
const handleErrors = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Route to retrieve all products
router.get('/', authenticate, authorize(['admin', 'employee']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await productService.getAllProducts();
    res.status(200).json(products);
  } catch (err) {
    next(err);
  }
});

// Route to add a new product
router.post('/', authenticate, authorize(['admin']), validateProduct, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { name, type, monthly_cost, coverage_details } = req.body;
    const newProduct = await productService.addProduct({ name, type, monthly_cost, coverage_details });
    res.status(201).json(newProduct);
  } catch (err) {
    next(err);
  }
});

// Route to update a product
router.put('/:id', authenticate, authorize(['admin']), validateProduct, async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { id } = req.params;
    const { name, type, monthly_cost, coverage_details } = req.body;
    const updatedProduct = await productService.updateProduct(id, { name, type, monthly_cost, coverage_details });
    res.status(200).json(updatedProduct);
  } catch (err) {
    next(err);
  }
});

// Route to delete a product
router.delete('/:id', authenticate, authorize(['admin']), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await productService.deleteProduct(id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

router.use(handleErrors);

export default router;
