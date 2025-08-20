import { exec } from 'child_process';

class BackupService {
  async backupDatabase() {
    const command = 'pg_dump -U postgres -d your_database -f backup.sql';
    exec(command, (err, stdout, stderr) => {
      if (err) {
        console.error('Error during backup:', stderr);
        return;
      }
      console.log('Database backup completed successfully.');
    });
  }
}

export default new BackupService();