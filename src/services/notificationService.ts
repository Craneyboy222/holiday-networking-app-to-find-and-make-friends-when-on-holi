import admin from 'firebase-admin';
import { logger } from '../utils/logger';

admin.initializeApp({
  credential: admin.credential.applicationDefault(),
});

export class NotificationService {
  async sendNotification(token: string, title: string, body: string) {
    const message = {
      notification: {
        title,
        body
      },
      token
    };

    try {
      const response = await admin.messaging().send(message);
      logger.info(`Notification sent: ${response}`);
    } catch (error) {
      logger.error(`Error sending notification: ${error.message}`);
    }
  }
}