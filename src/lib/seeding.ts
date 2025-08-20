import { query } from '../utils/database';

export const seedUsers = async () => {
  const users = [
    { username: 'user1', email: 'user1@example.com', password_hash: 'hash1' },
    { username: 'user2', email: 'user2@example.com', password_hash: 'hash2' }
  ];
  for (const user of users) {
    try {
      await query('INSERT INTO Users(username, email, password_hash) VALUES($1, $2, $3)', [user.username, user.email, user.password_hash]);
      console.log(`Seeded user: ${user.username}`);
    } catch (err) {
      console.error('Error seeding user', user.username, err);
    }
  }
};

export const seedEvents = async () => {
  const events = [
    { host_id: 1, event_name: 'Event One', event_date: new Date() },
    { host_id: 2, event_name: 'Event Two', event_date: new Date() }
  ];
  for (const event of events) {
    try {
      await query('INSERT INTO Events(host_id, event_name, event_date) VALUES($1, $2, $3)', [event.host_id, event.event_name, event.event_date]);
      console.log(`Seeded event: ${event.event_name}`);
    } catch (err) {
      console.error('Error seeding event', event.event_name, err);
    }
  }
};