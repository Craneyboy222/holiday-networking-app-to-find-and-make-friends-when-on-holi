import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { verifyToken } from '../middleware/authMiddleware';

const router = express.Router();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Utility function for sending error responses
const sendErrorResponse = (res: Response, message: string, code: number = 400) => {
  return res.status(code).json({ error: message });
};

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
};

// Create a new user
router.post(
  '/',
  body('username').isString().notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendErrorResponse(res, 'Validation failed', 422);
    }

    const { username, email, password } = req.body;

    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await pool.query(
        'INSERT INTO Users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id',
        [username, email, hashedPassword]
      );
      res.status(201).json({ userId: result.rows[0].id });
    } catch (error) {
      console.error(error);
      sendErrorResponse(res, 'Error creating user', 500);
    }
  }
);

// Get a list of users
router.get('/', verifyToken, async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT id, username, email, profile_picture FROM Users');
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    sendErrorResponse(res, 'Error retrieving users', 500);
  }
});

// Get a specific user
router.get(
  '/:id',
  verifyToken,
  param('id').isInt(),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendErrorResponse(res, 'Validation failed', 422);
    }

    const userId = parseInt(req.params.id, 10);

    try {
      const result = await pool.query('SELECT id, username, email, profile_picture, bio FROM Users WHERE id = $1', [userId]);
      if (result.rows.length === 0) {
        return sendErrorResponse(res, 'User not found', 404);
      }
      res.json(result.rows[0]);
    } catch (error) {
      console.error(error);
      sendErrorResponse(res, 'Error retrieving user', 500);
    }
  }
);

// Update a specific user
router.put(
  '/:id',
  verifyToken,
  param('id').isInt(),
  body('username').optional().isString(),
  body('email').optional().isEmail(),
  body('bio').optional().isString(),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendErrorResponse(res, 'Validation failed', 422);
    }

    const userId = parseInt(req.params.id, 10);
    const { username, email, bio } = req.body;

    try {
      await pool.query(
        'UPDATE Users SET username = COALESCE($1, username), email = COALESCE($2, email), bio = COALESCE($3, bio) WHERE id = $4',
        [username, email, bio, userId]
      );
      res.sendStatus(204);
    } catch (error) {
      console.error(error);
      sendErrorResponse(res, 'Error updating user', 500);
    }
  }
);

// Delete a user
router.delete(
  '/:id',
  verifyToken,
  param('id').isInt(),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendErrorResponse(res, 'Validation failed', 422);
    }

    const userId = parseInt(req.params.id, 10);

    try {
      await pool.query('DELETE FROM Users WHERE id = $1', [userId]);
      res.sendStatus(204);
    } catch (error) {
      console.error(error);
      sendErrorResponse(res, 'Error deleting user', 500);
    }
  }
);

router.use(errorHandler);

export default router;
