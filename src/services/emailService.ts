import nodemailer from 'nodemailer';
import { ErrorHandler } from '../utils/errorHandler';
import { Logger } from '../utils/logger';

class EmailService {
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  async sendEmail(to: string, subject: string, text: string) {
    try {
      await this.transporter.sendMail({ from: process.env.SMTP_USER, to, subject, text });
      Logger.info('Email sent successfully');
    } catch (error) {
      Logger.error('Error sending email', error);
      throw new ErrorHandler(500, 'Failed to send email');
    }
  }
}

export const emailService = new EmailService();