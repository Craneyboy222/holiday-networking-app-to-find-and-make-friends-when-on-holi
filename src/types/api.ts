/* API types */

/**
 * Represents a paginated API response
 */
export interface ApiResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * Represents a generic API error
 */
export interface ApiError {
  message: string;
  statusCode: number;
}

/**
 * Represents the payload for creating a user
 */
export interface CreateUserPayload {
  username: string;
  email: string;
  password: string;
  languagePreference: string;
}

/**
 * Represents the payload for updating a user profile
 */
export interface UpdateUserProfilePayload {
  username?: string;
  email?: string;
  profilePicture?: string;
  bio?: string;
  languagePreference?: string;
}