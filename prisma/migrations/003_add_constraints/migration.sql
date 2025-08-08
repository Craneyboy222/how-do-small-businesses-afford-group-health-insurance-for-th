/* Constraints migration */

ALTER TABLE UserPlans ADD CONSTRAINT chk_userplans_dates CHECK (start_date < end_date);
ALTER TABLE Documents ADD CONSTRAINT chk_documents_file_path CHECK (file_path != '');