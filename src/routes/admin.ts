import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { logger } from '../utils/logger';
import { getAdminById, updateAdmin, deleteAdmin, listUsers, deleteUser } from '../services/adminService';
import { isAuthenticated, isAdmin } from '../middleware/authMiddleware';
import { User } from '../models/User';

const router = express.Router();

// Middleware for checking admin authentication and authorization
router.use(isAuthenticated, isAdmin);

// Error handling middleware
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to get a list of all users
router.get('/users', async (req: Request, res: Response) => {
  try {
    const users = await listUsers();
    res.json(users);
  } catch (error) {
    logger.error('Error fetching users:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route to delete a user by admin
router.delete('/users/:id', [
  param('id').isInt().withMessage('User ID must be an integer')
], handleErrors, async (req: Request, res: Response) => {
  const userId = parseInt(req.params.id, 10);
  try {
    await deleteUser(userId);
    res.status(204).send();
  } catch (error) {
    logger.error(`Error deleting user with ID ${userId}:`, error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route to get admin details
router.get('/profile', async (req: Request, res: Response) => {
  try {
    const admin = await getAdminById(req.user.id);
    res.json(admin);
  } catch (error) {
    logger.error('Error fetching admin profile:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route to update admin details
router.put('/profile', [
  body('username').optional().isString().withMessage('Username must be a string'),
  body('email').optional().isEmail().withMessage('Email must be valid')
], handleErrors, async (req: Request, res: Response) => {
  try {
    const updatedAdmin = await updateAdmin(req.user.id, req.body);
    res.json(updatedAdmin);
  } catch (error) {
    logger.error('Error updating admin profile:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Route to delete admin account
router.delete('/profile', async (req: Request, res: Response) => {
  try {
    await deleteAdmin(req.user.id);
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting admin account:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
