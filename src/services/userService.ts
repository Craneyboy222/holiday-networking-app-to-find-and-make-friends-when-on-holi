import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { validationResult } from 'express-validator';
import { User } from '../models/User'; // Assuming a User model is defined
import { logger } from '../utils/logger';

const pool = new Pool(); // Configure with connection details

export class UserService {

  public static async createUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      logger.error('Validation failed', { errors: errors.array() });
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password, languagePreference } = req.body;

    try {
      const client = await pool.connect();

      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      const result = await client.query(
        'INSERT INTO Users (username, email, password_hash, language_preference) VALUES ($1, $2, $3, $4) RETURNING *',
        [username, email, passwordHash, languagePreference]
      );

      const newUser = result.rows[0];
      logger.info('User created successfully', { userId: newUser.id });

      res.status(201).json({ user: newUser });
    } catch (error) {
      logger.error('Error creating user', { error });
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public static async authenticateUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    const { email, password } = req.body;

    try {
      const client = await pool.connect();

      const result = await client.query('SELECT * FROM Users WHERE email = $1', [email]);
      const user = result.rows[0];

      if (!user) {
        logger.warn('Authentication failed: User not found', { email });
        return res.status(401).json({ error: 'Authentication failed' });
      }

      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) {
        logger.warn('Authentication failed: Incorrect password', { email });
        return res.status(401).json({ error: 'Authentication failed' });
      }

      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
      logger.info('User authenticated successfully', { userId: user.id });

      res.status(200).json({ token });
    } catch (error) {
      logger.error('Error authenticating user', { error });
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public static async getUserProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    const userId = parseInt(req.params.id, 10);

    try {
      const client = await pool.connect();

      const result = await client.query('SELECT * FROM Users WHERE id = $1', [userId]);
      const user = result.rows[0];

      if (!user) {
        logger.warn('User not found', { userId });
        return res.status(404).json({ error: 'User not found' });
      }

      logger.info('User profile retrieved successfully', { userId });
      res.status(200).json({ user });
    } catch (error) {
      logger.error('Error retrieving user profile', { error });
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public static async updateUserProfile(req: Request, res: Response, next: NextFunction): Promise<void> {
    const userId = parseInt(req.params.id, 10);
    const { username, email, bio, languagePreference } = req.body;

    try {
      const client = await pool.connect();

      const result = await client.query(
        'UPDATE Users SET username = $1, email = $2, bio = $3, language_preference = $4 WHERE id = $5 RETURNING *',
        [username, email, bio, languagePreference, userId]
      );

      const updatedUser = result.rows[0];

      if (!updatedUser) {
        logger.warn('User not found for update', { userId });
        return res.status(404).json({ error: 'User not found' });
      }

      logger.info('User profile updated successfully', { userId });
      res.status(200).json({ user: updatedUser });
    } catch (error) {
      logger.error('Error updating user profile', { error });
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public static async deleteUser(req: Request, res: Response, next: NextFunction): Promise<void> {
    const userId = parseInt(req.params.id, 10);

    try {
      const client = await pool.connect();

      const result = await client.query('DELETE FROM Users WHERE id = $1 RETURNING *', [userId]);
      const deletedUser = result.rows[0];

      if (!deletedUser) {
        logger.warn('User not found for deletion', { userId });
        return res.status(404).json({ error: 'User not found' });
      }

      logger.info('User deleted successfully', { userId });
      res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
      logger.error('Error deleting user', { error });
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}
