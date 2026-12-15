ALTER TABLE user_email_preferences ADD COLUMN IF NOT EXISTS feedback_emails boolean NOT NULL DEFAULT true;
