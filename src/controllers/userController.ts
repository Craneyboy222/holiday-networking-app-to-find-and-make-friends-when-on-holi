import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { User } from '../models/user';
import { logger } from '../utils/logger';

class UserController {
  public async getUsers(req: Request, res: Response): Promise<Response> {
    try {
      const users = await User.findAll();
      return res.json(users);
    } catch (error) {
      logger.error('Error retrieving users', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public async createUser(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const newUser = await User.create(req.body);
      return res.status(201).json(newUser);
    } catch (error) {
      logger.error('Error creating user', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public async getUser(req: Request, res: Response): Promise<Response> {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.json(user);
    } catch (error) {
      logger.error('Error retrieving user', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public async updateUser(req: Request, res: Response): Promise<Response> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      await user.update(req.body);
      return res.json(user);
    } catch (error) {
      logger.error('Error updating user', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public async deleteUser(req: Request, res: Response): Promise<Response> {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      await user.destroy();
      return res.status(204).send();
    } catch (error) {
      logger.error('Error deleting user', error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const userController = new UserController();