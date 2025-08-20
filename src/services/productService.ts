import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  profile_picture?: string;
  bio?: string;
  language_preference?: string;
}

export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET as string, (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT id, username, email, profile_picture, bio FROM Users');
    res.status(200).json(result.rows);
  } catch (error) {
    logger.error(`Error fetching users: ${error.message}`);
    res.status(500).send('Internal Server Error');
  }
};

export const createUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, email, password_hash, profile_picture, bio, language_preference } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO Users (username, email, password_hash, profile_picture, bio, language_preference) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [username, email, password_hash, profile_picture, bio, language_preference]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    logger.error(`Error creating user: ${error.message}`);
    res.status(500).send('Internal Server Error');
  }
};

export const getUserById = async (req: Request, res: Response) => {
  const userId = parseInt(req.params.id, 10);

  try {
    const result = await pool.query('SELECT id, username, email, profile_picture, bio FROM Users WHERE id = $1', [userId]);
    if (result.rows.length === 0) {
      return res.status(404).send('User not found');
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    logger.error(`Error fetching user by ID: ${error.message}`);
    res.status(500).send('Internal Server Error');
  }
};

export const updateUser = async (req: Request, res: Response) => {
  const userId = parseInt(req.params.id, 10);
  const { username, email, profile_picture, bio, language_preference } = req.body;

  try {
    const result = await pool.query(
      'UPDATE Users SET username = $1, email = $2, profile_picture = $3, bio = $4, language_preference = $5 WHERE id = $6 RETURNING *',
      [username, email, profile_picture, bio, language_preference, userId]
    );
    if (result.rows.length === 0) {
      return res.status(404).send('User not found');
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    logger.error(`Error updating user: ${error.message}`);
    res.status(500).send('Internal Server Error');
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  const userId = parseInt(req.params.id, 10);

  try {
    const result = await pool.query('DELETE FROM Users WHERE id = $1 RETURNING *', [userId]);
    if (result.rows.length === 0) {
      return res.status(404).send('User not found');
    }
    res.status(204).send();
  } catch (error) {
    logger.error(`Error deleting user: ${error.message}`);
    res.status(500).send('Internal Server Error');
  }
};
