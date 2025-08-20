import { migrateUp, migrateDown } from '../lib/migrations';

class MigrationService {
  async migrateUp() {
    try {
      await migrateUp();
      console.log('Migration up completed successfully.');
    } catch (err) {
      console.error('Migration up failed:', err);
    }
  }

  async migrateDown() {
    try {
      await migrateDown();
      console.log('Migration down completed successfully.');
    } catch (err) {
      console.error('Migration down failed:', err);
    }
  }
}

export default new MigrationService();