import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { validationResult } from 'express-validator';

// Initialize PostgreSQL client
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// JWT Secret and Expiration
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const JWT_EXPIRATION = process.env.JWT_EXPIRATION || '1h';

// Error Logging
const logError = (error: any) => {
  console.error(error);
};

// User Authentication
export const authenticateUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    const client = await pool.connect();

    try {
      const result = await client.query('SELECT * FROM Users WHERE email = $1', [email]);
      const user = result.rows[0];

      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password' });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
      res.json({ token });
    } finally {
      client.release();
    }
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// Token Verification Middleware
export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('x-auth-token');

  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    logError(error);
    res.status(401).json({ message: 'Token is not valid' });
  }
};

// Password Hashing
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
};

// User Registration
export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password, language_preference } = req.body;
    const client = await pool.connect();

    try {
      const hashedPassword = await hashPassword(password);
      const result = await client.query(
        'INSERT INTO Users (username, email, password_hash, language_preference) VALUES ($1, $2, $3, $4) RETURNING *',
        [username, email, hashedPassword, language_preference]
      );

      const user = result.rows[0];
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
      res.status(201).json({ token });
    } finally {
      client.release();
    }
  } catch (error) {
    logError(error);
    res.status(500).json({ message: 'Server Error' });
  }
};