/* User types */

/**
 * Represents a user in the system
 */
export interface User {
  id: number;
  username: string;
  email: string;
  profilePicture?: string;
  bio?: string;
  languagePreference: string;
}

/**
 * Represents the privacy settings of a user
 */
export interface PrivacySettings {
  showLocation: boolean;
  showOnlineStatus: boolean;
  allowMessagesFromNonFriends: boolean;
}

/**
 * Represents a user review
 */
export interface Review {
  reviewerId: number;
  revieweeId: number;
  rating: number;
  reviewText: string;
  timestamp: Date;
}