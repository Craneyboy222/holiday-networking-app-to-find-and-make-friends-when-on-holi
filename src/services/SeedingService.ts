import DatabaseService from './DatabaseService';

class SeedingService {
  async seedDatabase() {
    try {
      // Example seed data
      const users = [
        { username: 'john_doe', email: 'john@example.com', password_hash: 'hashed_password', profile_picture: '', bio: 'Hello there!', language_preference: 'en' },
        // More users
      ];
      for (const user of users) {
        await DatabaseService.createUser(user);
      }
      console.log('Database seeding completed successfully.');
    } catch (err) {
      console.error('Database seeding failed:', err);
    }
  }
}

export default new SeedingService();