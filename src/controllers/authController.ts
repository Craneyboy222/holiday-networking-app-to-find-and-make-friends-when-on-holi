import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { User } from '../models/user';
import { logger } from '../utils/logger';
import bcrypt from 'bcrypt';

class AuthController {
  public async login(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ where: { email } });
      if (!user || !bcrypt.compareSync(password, user.password_hash)) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }
      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
      return res.json({ token });
    } catch (error) {
      logger.error('Error during login', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public async register(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const { username, email, password } = req.body;
      const passwordHash = bcrypt.hashSync(password, 10);
      const newUser = await User.create({ username, email, password_hash: passwordHash });
      const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
      return res.status(201).json({ token });
    } catch (error) {
      logger.error('Error during registration', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const authController = new AuthController();