import { Pool } from 'pg';
import { User } from '../models/User';

export class UserRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async createUser(user: User): Promise<User> {
    const query = 'INSERT INTO Users (username, email, password_hash, profile_picture, bio, language_preference) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *';
    const values = [user.username, user.email, user.passwordHash, user.profilePicture, user.bio, user.languagePreference];
    const { rows } = await this.pool.query(query, values);
    return rows[0];
  }

  async getUserById(userId: number): Promise<User | null> {
    const query = 'SELECT * FROM Users WHERE id = $1';
    const { rows } = await this.pool.query(query, [userId]);
    return rows[0] || null;
  }

  async updateUser(userId: number, user: Partial<User>): Promise<void> {
    const fields = Object.keys(user);
    const values = Object.values(user);
    const setClause = fields.map((field, index) => `${field} = $${index + 1}`).join(', ');
    const query = `UPDATE Users SET ${setClause} WHERE id = $${fields.length + 1}`;
    await this.pool.query(query, [...values, userId]);
  }

  async deleteUser(userId: number): Promise<void> {
    const query = 'DELETE FROM Users WHERE id = $1';
    await this.pool.query(query, [userId]);
  }
}