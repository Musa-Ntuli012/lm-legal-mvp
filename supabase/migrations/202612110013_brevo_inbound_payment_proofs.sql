CREATE TABLE IF NOT EXISTS inbound_payment_emails (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 provider_message_id text NOT NULL UNIQUE,
 sender_email varchar(254) NOT NULL,
 subject text NOT NULL,
 received_at timestamptz NOT NULL DEFAULT now(),
 order_id uuid REFERENCES orders(id) ON DELETE SET NULL,
 attachment_names jsonb NOT NULL DEFAULT '[]'::jsonb,
 attachment_count integer NOT NULL DEFAULT 0 CHECK (attachment_count >= 0),
 spam_score numeric,
 status text NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW','MATCHED','UNMATCHED','REVIEWED')),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS inbound_payment_emails_queue_idx ON inbound_payment_emails(status,received_at DESC);
ALTER TABLE inbound_payment_emails ENABLE ROW LEVEL SECURITY;
