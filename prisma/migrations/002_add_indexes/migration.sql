CREATE INDEX idx_users_username ON Users(username);
CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_locations_user_id ON Locations(user_id);
CREATE INDEX idx_messages_sender_id ON Messages(sender_id);
CREATE INDEX idx_messages_receiver_id ON Messages(receiver_id);
CREATE INDEX idx_events_host_id ON Events(host_id);
CREATE INDEX idx_reviews_reviewer_id ON Reviews(reviewer_id);
CREATE INDEX idx_reviews_reviewee_id ON Reviews(reviewee_id);