import { Pool } from 'pg';
import { logError } from './logger';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432', 10)
});

export const query = async (text: string, params?: any[]) => {
  const client = await pool.connect();
  try {
    return await client.query(text, params);
  } catch (err) {
    logError('Database query error', err);
    throw err;
  } finally {
    client.release();
  }
};

export const transaction = async (callback: (client: PoolClient) => Promise<void>) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await callback(client);
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    logError('Transaction error', err);
    throw err;
  } finally {
    client.release();
  }
};