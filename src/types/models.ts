export interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  profile_picture?: string;
  bio?: string;
  language_preference?: string;
}

export interface Location {
  id: number;
  user_id: number;
  latitude: number;
  longitude: number;
  timestamp?: Date;
}

export interface Message {
  id: number;
  sender_id: number;
  receiver_id: number;
  message_text: string;
  timestamp?: Date;
}

export interface Event {
  id: number;
  host_id: number;
  event_name: string;
  event_description?: string;
  event_date: Date;
  location?: string;
}

export interface Review {
  id: number;
  reviewer_id: number;
  reviewee_id: number;
  rating: number;
  review_text?: string;
  timestamp?: Date;
}