/* Error types */

/**
 * Represents a generic error
 */
export interface GenericError {
  message: string;
  code?: string;
}

/**
 * Represents a not found error
 */
export interface NotFoundError extends GenericError {}

/**
 * Represents an authentication error
 */
export interface AuthenticationError extends GenericError {}

/**
 * Represents an authorization error
 */
export interface AuthorizationError extends GenericError {}