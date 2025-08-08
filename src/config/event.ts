/* Event configuration */
export const EVENT_CONFIG = {
  notifications: {
    enrollmentDeadline: {
      leadTimeDays: 7, // Notify users 7 days before the deadline
      repeatIntervalDays: 1 // Repeat notifications daily
    },
    documentExpiry: {
      leadTimeDays: 14, // Notify users 14 days before document expiry
    }
  },
  logging: {
    level: 'info', // Options: 'error', 'warn', 'info', 'debug'
    file: '/var/logs/app-events.log',
    maxSize: '10m', // Maximum log file size before rotation
    maxFiles: '14d' // Retain logs for 14 days
  }
};