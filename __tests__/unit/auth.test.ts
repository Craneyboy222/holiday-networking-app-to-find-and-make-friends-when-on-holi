import { authenticateUser, createUser } from '../services/authService';
import { hashPassword, verifyPassword } from '../utils/passwordUtils';

describe('Authentication Service', () => {
  test('should create a user with hashed password', async () => {
    const user = await createUser('testuser', 'password123', 'test@example.com');
    expect(user).toHaveProperty('id');
    expect(hashPassword).toHaveBeenCalledWith('password123');
  });

  test('should authenticate user with correct password', async () => {
    const result = await authenticateUser('testuser', 'password123');
    expect(result).toBeTruthy();
  });

  test('should reject authentication with incorrect password', async () => {
    const result = await authenticateUser('testuser', 'wrongpassword');
    expect(result).toBeFalsy();
  });
});