ALTER TABLE submissions ADD COLUMN IF NOT EXISTS current_stage smallint NOT NULL DEFAULT 0 CHECK(current_stage BETWEEN 0 AND 6);
ALTER TABLE email_outbox DROP CONSTRAINT IF EXISTS email_outbox_status_check;
ALTER TABLE email_outbox ADD CONSTRAINT email_outbox_status_check CHECK(status IN ('PENDING','SENDING','SENT','FAILED','CANCELLED'));
CREATE TABLE IF NOT EXISTS user_email_preferences (
 user_id uuid PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
 deadline_reminders boolean NOT NULL DEFAULT true,
 updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE user_email_preferences ENABLE ROW LEVEL SECURITY;
