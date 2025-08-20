/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: hourly, daily, weekly
  retentionPeriod: 30, // Retention period in days
  backupLocation: 's3://myapp-backups/',
  encryption: true,
  notificationEmails: ['admin@myapp.com']
};