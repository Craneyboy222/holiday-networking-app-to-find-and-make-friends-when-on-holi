import { Request, Response, NextFunction } from 'express';
import { Order, OrderStatus } from '../models/orderModel';
import { validateOrder, validateOrderUpdate } from '../validators/orderValidator';
import { authenticateUser, authorizeOrderAccess } from '../middleware/authMiddleware';
import logger from '../utils/logger';

/**
 * Order management service
 */

// Create a new order
export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = validateOrder(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const order = new Order({
      userId: req.user.id,
      items: req.body.items,
      total: req.body.total,
      status: OrderStatus.PENDING,
    });

    await order.save();
    res.status(201).send(order);
  } catch (err) {
    logger.error('Error creating order:', err);
    res.status(500).send('Internal Server Error');
  }
};

// Get order by ID
export const getOrderById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).send('Order not found');

    if (!authorizeOrderAccess(req.user, order)) {
      return res.status(403).send('Access denied');
    }

    res.send(order);
  } catch (err) {
    logger.error('Error retrieving order:', err);
    res.status(500).send('Internal Server Error');
  }
};

// Update an existing order
export const updateOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { error } = validateOrderUpdate(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).send('Order not found');

    if (!authorizeOrderAccess(req.user, order)) {
      return res.status(403).send('Access denied');
    }

    order.items = req.body.items || order.items;
    order.total = req.body.total || order.total;
    await order.save();

    res.send(order);
  } catch (err) {
    logger.error('Error updating order:', err);
    res.status(500).send('Internal Server Error');
  }
};

// Delete an order
export const deleteOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).send('Order not found');

    if (!authorizeOrderAccess(req.user, order)) {
      return res.status(403).send('Access denied');
    }

    await order.remove();
    res.send(order);
  } catch (err) {
    logger.error('Error deleting order:', err);
    res.status(500).send('Internal Server Error');
  }
};

// Middleware for order-specific routes
export const orderMiddleware = [authenticateUser, /* add other middlewares if needed */];