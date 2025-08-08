/* Indexes migration */

CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_userplans_start_date ON UserPlans(start_date);
CREATE INDEX idx_documents_user_id ON Documents(user_id);