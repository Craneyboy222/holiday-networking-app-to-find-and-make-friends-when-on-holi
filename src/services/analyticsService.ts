import { Request, Response, NextFunction } from 'express';
import { Analytics } from '../models/Analytics';

export class AnalyticsService {
  async trackEvent(req: Request, res: Response, next: NextFunction) {
    const { userId, eventType, metadata } = req.body;
    try {
      await Analytics.create({ userId, eventType, metadata });
      res.json({ message: 'Event tracked successfully' });
    } catch (error) {
      console.error('Error tracking event:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async getUsageStatistics(req: Request, res: Response, next: NextFunction) {
    try {
      const stats = await Analytics.getStatistics();
      res.json(stats);
    } catch (error) {
      console.error('Error fetching statistics:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}