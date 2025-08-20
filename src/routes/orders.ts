import express from 'express';
import { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateToken, authorizeUser } from '../middleware/auth';
import { OrderService } from '../services/orderService';
import { Order } from '../types/order';
import { logger } from '../utils/logger';

const router = express.Router();
const orderService = new OrderService();

// Middleware for error handling
function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  logger.error(err.message);
  res.status(500).json({ message: 'Internal server error' });
}

// Route to create a new order
router.post(
  '/',
  authenticateToken,
  authorizeUser,
  body('productId').isInt().withMessage('Product ID must be an integer'),
  body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const order: Order = {
        userId: req.user.id,
        productId: req.body.productId,
        quantity: req.body.quantity
      };

      const createdOrder = await orderService.createOrder(order);
      res.status(201).json(createdOrder);
    } catch (err) {
      next(err);
    }
  }
);

// Route to get an order by ID
router.get(
  '/:orderId',
  authenticateToken,
  authorizeUser,
  param('orderId').isInt().withMessage('Order ID must be an integer'),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const orderId = parseInt(req.params.orderId);
      const order = await orderService.getOrderById(orderId);

      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      res.status(200).json(order);
    } catch (err) {
      next(err);
    }
  }
);

// Route to update an order
router.put(
  '/:orderId',
  authenticateToken,
  authorizeUser,
  param('orderId').isInt().withMessage('Order ID must be an integer'),
  body('quantity').optional().isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const orderId = parseInt(req.params.orderId);
      const updates = req.body;

      const updatedOrder = await orderService.updateOrder(orderId, updates);

      if (!updatedOrder) {
        return res.status(404).json({ message: 'Order not found or not updated' });
      }

      res.status(200).json(updatedOrder);
    } catch (err) {
      next(err);
    }
  }
);

// Route to delete an order
router.delete(
  '/:orderId',
  authenticateToken,
  authorizeUser,
  param('orderId').isInt().withMessage('Order ID must be an integer'),
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const orderId = parseInt(req.params.orderId);
      const success = await orderService.deleteOrder(orderId);

      if (!success) {
        return res.status(404).json({ message: 'Order not found or not deleted' });
      }

      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
);

router.use(errorHandler);

export default router;
