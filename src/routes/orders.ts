import express from 'express';
import { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateToken, authorizeRole } from '../middleware/auth';
import { createOrder, getOrderById, getAllOrders, updateOrder, deleteOrder } from '../controllers/orderController';
import { Order } from '../models/Order';

const router = express.Router();

// Middleware for logging and error handling
const logErrors = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  next(err);
};

const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  res.status(500).json({ error: err.message });
};

// Validation middleware
const validateOrderId = [
  param('orderId').isInt({ gt: 0 }).withMessage('Order ID must be a positive integer'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

const validateOrder = [
  body('userId').isInt({ gt: 0 }).withMessage('User ID must be a positive integer'),
  body('planId').isInt({ gt: 0 }).withMessage('Plan ID must be a positive integer'),
  body('startDate').isISO8601().withMessage('Start date must be a valid date'),
  body('endDate').isISO8601().withMessage('End date must be a valid date'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Routes
router.get('/', authenticateToken, authorizeRole(['admin', 'employee']), async (req: Request, res: Response) => {
  try {
    const orders = await getAllOrders();
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve orders' });
  }
});

router.get('/:orderId', authenticateToken, authorizeRole(['admin', 'employee']), validateOrderId, async (req: Request, res: Response) => {
  try {
    const orderId = parseInt(req.params.orderId);
    const order = await getOrderById(orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve order' });
  }
});

router.post('/', authenticateToken, authorizeRole(['admin']), validateOrder, async (req: Request, res: Response) => {
  try {
    const orderData: Order = req.body;
    const newOrder = await createOrder(orderData);
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

router.put('/:orderId', authenticateToken, authorizeRole(['admin']), validateOrderId, validateOrder, async (req: Request, res: Response) => {
  try {
    const orderId = parseInt(req.params.orderId);
    const orderData: Order = req.body;
    const updatedOrder = await updateOrder(orderId, orderData);
    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order' });
  }
});

router.delete('/:orderId', authenticateToken, authorizeRole(['admin']), validateOrderId, async (req: Request, res: Response) => {
  try {
    const orderId = parseInt(req.params.orderId);
    const result = await deleteOrder(orderId);
    if (!result) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete order' });
  }
});

router.use(logErrors);
router.use(errorHandler);

export default router;
