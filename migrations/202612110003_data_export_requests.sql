CREATE TABLE data_export_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
 status varchar(16) NOT NULL DEFAULT 'READY' CHECK(status IN ('READY','EXPIRED','FAILED')),
 requested_at timestamptz NOT NULL DEFAULT now(),
 ready_at timestamptz NOT NULL DEFAULT now(),
 expires_at timestamptz NOT NULL DEFAULT now()+interval '7 days',
 downloaded_at timestamptz
);
CREATE INDEX data_export_requests_user_idx ON data_export_requests(user_id,requested_at DESC);
CREATE INDEX data_export_requests_expiry_idx ON data_export_requests(expires_at) WHERE status='READY';
ALTER TABLE data_export_requests ENABLE ROW LEVEL SECURITY;
