ALTER TABLE privacy_requests ADD COLUMN IF NOT EXISTS identity_checks jsonb NOT NULL DEFAULT '[false,false]'::jsonb;
ALTER TABLE privacy_requests ADD COLUMN IF NOT EXISTS deletion_steps jsonb NOT NULL DEFAULT '[false,false,false,false]'::jsonb;
