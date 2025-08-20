/* Common types */

/**
 * Represents a geographic location
 */
export interface GeoLocation {
  latitude: number;
  longitude: number;
}

/**
 * Represents a timestamped entity
 */
export interface Timestamped {
  timestamp: Date;
}