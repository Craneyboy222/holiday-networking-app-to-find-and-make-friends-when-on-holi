import { authenticateUser } from '../services/authService';
import { createUser } from '../services/userService';

beforeAll(async () => {
  await createUser('integrationUser', 'integrationPass', 'integration@example.com');
});

describe('Authentication Integration Tests', () => {
  test('should authenticate existing user', async () => {
    const result = await authenticateUser('integrationUser', 'integrationPass');
    expect(result).toBeTruthy();
  });

  test('should not authenticate non-existing user', async () => {
    const result = await authenticateUser('nonexistent', 'password');
    expect(result).toBeFalsy();
  });
});