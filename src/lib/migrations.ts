import { Pool } from 'pg';

const pool = new Pool();

export const migrateUp = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Your migration scripts
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};

export const migrateDown = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Your rollback scripts
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
};