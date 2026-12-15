ALTER TABLE orders ADD COLUMN proof_sha256 char(64);
CREATE INDEX orders_proof_sha256_idx ON orders(proof_sha256) WHERE proof_sha256 IS NOT NULL;
CREATE TABLE payment_review_locks (
 order_id uuid PRIMARY KEY REFERENCES orders(id) ON DELETE CASCADE,
 user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 touched_at timestamptz NOT NULL DEFAULT now(),
 expires_at timestamptz NOT NULL
);
CREATE INDEX payment_review_locks_expiry_idx ON payment_review_locks(expires_at);
ALTER TABLE payment_review_locks ENABLE ROW LEVEL SECURITY;
