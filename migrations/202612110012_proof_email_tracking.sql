ALTER TABLE orders ADD COLUMN IF NOT EXISTS proof_method text NOT NULL DEFAULT 'UPLOAD';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS proof_email_requested_at timestamptz;
DO $$ BEGIN
  ALTER TABLE orders ADD CONSTRAINT orders_proof_method_check CHECK (proof_method IN ('UPLOAD','EMAIL'));
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
