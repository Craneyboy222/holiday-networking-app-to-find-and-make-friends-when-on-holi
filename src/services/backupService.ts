import { exec } from 'child_process';

export class BackupService {
  scheduleBackup(cronTime: string) {
    // Use a library such as node-cron for scheduling
    const cron = require('node-cron');
    cron.schedule(cronTime, this.performBackup);
  }

  performBackup() {
    exec('pg_dump mydatabase > backup.sql', (error, stdout, stderr) => {
      if (error) {
        console.error('Error during backup:', error);
        return;
      }
      console.log('Backup successful:', stdout);
    });
  }
}