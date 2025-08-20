/* TypeScript types */
export type UserRole = 'user' | 'admin' | 'moderator';

export interface User {
  id: number;
  username: string;
  email: string;
  passwordHash: string;
  profilePicture?: string;
  bio?: string;
  languagePreference: string;
  role: UserRole;
}

export interface Event {
  id: number;
  hostId: number;
  name: string;
  description?: string;
  date: Date;
  location: string;
}

export interface Review {
  id: number;
  reviewerId: number;
  revieweeId: number;
  rating: number;
  text?: string;
  timestamp: Date;
}