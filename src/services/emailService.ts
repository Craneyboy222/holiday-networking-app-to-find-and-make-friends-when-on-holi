import nodemailer from 'nodemailer';
import { logger } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'user@example.com',
    pass: 'yourpassword'
  }
});

export class EmailService {
  async sendEmail(to: string, subject: string, text: string) {
    try {
      const info = await transporter.sendMail({
        from: 'no-reply@example.com',
        to,
        subject,
        text
      });
      logger.info(`Email sent: ${info.messageId}`);
    } catch (error) {
      logger.error(`Error sending email: ${error.message}`);
    }
  }
}