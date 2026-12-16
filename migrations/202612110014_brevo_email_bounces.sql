ALTER TABLE email_outbox ADD COLUMN IF NOT EXISTS provider_message_id text;
ALTER TABLE email_outbox ADD COLUMN IF NOT EXISTS related_order_id uuid REFERENCES orders(id) ON DELETE SET NULL;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS proof_email_bounced_at timestamptz;
CREATE TABLE IF NOT EXISTS email_delivery_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 provider_message_id text NOT NULL,
 event_type text NOT NULL,
 recipient_email varchar(254),
 event_at timestamptz NOT NULL DEFAULT now(),
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(provider_message_id,event_type)
);
ALTER TABLE email_delivery_events ENABLE ROW LEVEL SECURITY;
