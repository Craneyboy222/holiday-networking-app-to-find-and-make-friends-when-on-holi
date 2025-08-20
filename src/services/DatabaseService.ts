import { Pool } from 'pg';
import { validateUser, validateMessage, validateEvent, validateReview } from '../lib/validation';

const pool = new Pool();

class DatabaseService {
  async createUser(userData) {
    validateUser(userData);
    const { username, email, password_hash, profile_picture, bio, language_preference } = userData;
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const res = await client.query(
        'INSERT INTO Users (username, email, password_hash, profile_picture, bio, language_preference) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
        [username, email, password_hash, profile_picture, bio, language_preference]
      );
      await client.query('COMMIT');
      return res.rows[0].id;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  }

  async getUserById(userId) {
    const res = await pool.query('SELECT * FROM Users WHERE id = $1', [userId]);
    return res.rows[0];
  }

  // Additional CRUD operations for Messages, Events, Reviews, etc.
}

export default new DatabaseService();