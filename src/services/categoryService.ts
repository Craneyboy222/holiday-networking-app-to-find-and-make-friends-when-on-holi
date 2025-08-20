import { Request, Response } from 'express';
import { Pool } from 'pg';
import { logger } from '../utils/logger';

const pool = new Pool();

export class CategoryService {
  async getCategories(req: Request, res: Response) {
    try {
      const result = await pool.query('SELECT * FROM Categories');
      res.json(result.rows);
    } catch (error) {
      logger.error(`Error fetching categories: ${error.message}`);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Additional methods for createCategory, updateCategory, deleteCategory
}