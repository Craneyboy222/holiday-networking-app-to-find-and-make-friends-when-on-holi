import { Pool } from 'pg';
import { createUser, getUser, updateUser, deleteUser } from '../src/services/userService';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

beforeAll(async () => {
  await pool.query('BEGIN');
});

afterAll(async () => {
  await pool.query('ROLLBACK');
  await pool.end();
});

describe('User Service', () => {
  it('should create a new user', async () => {
    const user = await createUser(pool, { username: 'testuser', email: 'test@example.com', password: 'password123' });
    expect(user).toHaveProperty('id');
  });

  it('should retrieve a user by ID', async () => {
    const user = await getUser(pool, 1);
    expect(user).toHaveProperty('username', 'testuser');
  });

  it('should update a user profile', async () => {
    const user = await updateUser(pool, 1, { bio: 'Updated bio' });
    expect(user).toHaveProperty('bio', 'Updated bio');
  });

  it('should delete a user', async () => {
    const success = await deleteUser(pool, 1);
    expect(success).toBe(true);
  });
});