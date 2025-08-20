import { getUserProfile, updateUserProfile } from '../services/userService';

describe('User Integration Tests', () => {
  test('should retrieve and update user profile', async () => {
    const profile = await getUserProfile(2);
    expect(profile).toHaveProperty('username');
    const updatedProfile = await updateUserProfile(2, { bio: 'Updated integration bio' });
    expect(updatedProfile.bio).toBe('Updated integration bio');
  });
});