import { Analytics } from 'analytics-node';

const analytics = new Analytics(process.env.SEGMENT_WRITE_KEY);

export function trackEvent(userId: string, event: string, properties: object) {
  analytics.track({ userId, event, properties });
}