/* Event configuration */
export const EVENT_CONFIG = {
  maxParticipants: 100,
  cancellationPolicy: '24 hours before event start',
  reminderNotification: {
    enabled: true,
    timeBefore: '1 hour', // Options: 30 minutes, 1 hour, 2 hours
  },
  privacyOptions: ['public', 'private'],
  defaultCoverImage: '/images/default-event-cover.jpg'
};