import { ErrorHandler } from '../utils/errorHandler';
import { Logger } from '../utils/logger';
import { Server } from 'socket.io';

class NotificationService {
  private io: Server;

  constructor(io: Server) {
    this.io = io;
  }

  sendNotification(userId: number, message: string) {
    try {
      this.io.to(`user_${userId}`).emit('notification', message);
      Logger.info('Notification sent successfully');
    } catch (error) {
      Logger.error('Error sending notification', error);
      throw new ErrorHandler(500, 'Failed to send notification');
    }
  }
}

export const notificationService = (io: Server) => new NotificationService(io);