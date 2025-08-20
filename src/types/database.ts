/* Database types */

/**
 * Represents a user record in the database
 */
export interface DbUser {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  profilePicture?: string;
  bio?: string;
  languagePreference: string;
}

/**
 * Represents a location record in the database
 */
export interface DbLocation {
  id: number;
  userId: number;
  latitude: number;
  longitude: number;
  timestamp: Date;
}

/**
 * Represents a message record in the database
 */
export interface DbMessage {
  id: number;
  senderId: number;
  receiverId: number;
  messageText: string;
  timestamp: Date;
}

/**
 * Represents an event record in the database
 */
export interface DbEvent {
  id: number;
  hostId: number;
  eventName: string;
  eventDescription?: string;
  eventDate: Date;
  location: string;
}

/**
 * Represents a review record in the database
 */
export interface DbReview {
  id: number;
  reviewerId: number;
  revieweeId: number;
  rating: number;
  reviewText: string;
  timestamp: Date;
}