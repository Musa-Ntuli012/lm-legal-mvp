ALTER TABLE user_email_preferences ADD COLUMN IF NOT EXISTS submission_receipts boolean NOT NULL DEFAULT true;
