import { getUserProfile, updateUserProfile } from '../services/userService';

describe('User Service', () => {
  test('should retrieve user profile', async () => {
    const userProfile = await getUserProfile(1);
    expect(userProfile).toHaveProperty('username');
  });

  test('should update user profile', async () => {
    const updatedProfile = await updateUserProfile(1, { bio: 'New bio' });
    expect(updatedProfile.bio).toBe('New bio');
  });
});