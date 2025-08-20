import { User, Location, Message, Event, Review } from './models';

export interface IUserRepository {
  createUser: (user: Partial<User>) => Promise<User>;
  getUserById: (id: number) => Promise<User | null>;
  updateUser: (id: number, userData: Partial<User>) => Promise<User>;
  deleteUser: (id: number) => Promise<void>;
}

export interface ILocationRepository {
  getLocationsNearby: (latitude: number, longitude: number, radius: number) => Promise<Location[]>;
}

export interface IMessageRepository {
  sendMessage: (message: Partial<Message>) => Promise<Message>;
  getMessagesForUser: (userId: number) => Promise<Message[]>;
}

export interface IEventRepository {
  createEvent: (event: Partial<Event>) => Promise<Event>;
  getEvents: () => Promise<Event[]>;
}

export interface IReviewRepository {
  submitReview: (review: Partial<Review>) => Promise<Review>;
  getReviewsForUser: (userId: number) => Promise<Review[]>;
}