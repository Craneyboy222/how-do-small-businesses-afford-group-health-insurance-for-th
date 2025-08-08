/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'daily', 'weekly', 'monthly'
  time: '02:00', // 24-hour format
  location: 's3://company-backups/',
  retentionPeriod: 30, // Number of days to keep backups
  encryption: true,
  notificationEmail: 'admin@company.com'
};