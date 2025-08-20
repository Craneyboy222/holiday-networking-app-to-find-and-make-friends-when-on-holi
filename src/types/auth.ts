/* Authentication types */

/**
 * Represents user credentials for authentication
 */
export interface Credentials {
  email: string;
  password: string;
}

/**
 * Represents an authentication token
 */
export interface AuthToken {
  token: string;
  expiresIn: number;
}

/**
 * Represents the payload of a JWT
 */
export interface JwtPayload {
  userId: number;
  username: string;
  iat: number;
  exp: number;
}