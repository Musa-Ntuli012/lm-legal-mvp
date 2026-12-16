CREATE TYPE user_role AS ENUM ('MEMBER','MARKER','ADMIN','OWNER');
CREATE TYPE account_status AS ENUM ('PENDING_EMAIL','ACTIVE','SUSPENDED','DELETED');
CREATE TYPE task_status AS ENUM ('DRAFT','SCHEDULED','PUBLISHED','CLOSED','ARCHIVED');
CREATE TYPE submission_status AS ENUM ('DRAFT','SUBMITTED','IN_REVIEW','MARKED','RELEASED');
CREATE TYPE order_status AS ENUM ('AWAITING_PROOF','PROOF_RECEIVED','PROVISIONAL','VERIFIED','REJECTED','EXPIRED','REFUNDED');

CREATE TABLE users (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), display_name varchar(120) NOT NULL, email varchar(254) NOT NULL UNIQUE,
 password_hash text NOT NULL, role user_role NOT NULL DEFAULT 'MEMBER', status account_status NOT NULL DEFAULT 'PENDING_EMAIL',
 degree_program varchar(120), study_year varchar(32), institution varchar(180), terms_version varchar(40), privacy_version varchar(40), consented_at timestamptz,
 mfa_secret_ciphertext text, mfa_secret_iv varchar(24), mfa_secret_tag varchar(32), mfa_enabled_at timestamptz,
 mfa_pending_ciphertext text, mfa_pending_iv varchar(24), mfa_pending_tag varchar(32),
 email_verified_at timestamptz, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(), deleted_at timestamptz
);
CREATE TABLE mfa_recovery_codes (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 code_hash char(64) NOT NULL, used_at timestamptz, created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(user_id,code_hash)
);
CREATE INDEX mfa_recovery_codes_active_idx ON mfa_recovery_codes(user_id) WHERE used_at IS NULL;
CREATE TABLE user_sessions (sid varchar PRIMARY KEY, sess json NOT NULL, expire timestamptz NOT NULL);
CREATE INDEX user_sessions_expire_idx ON user_sessions(expire);
CREATE TABLE auth_events (id bigserial PRIMARY KEY, user_id uuid REFERENCES users(id) ON DELETE SET NULL, email_hash char(64) NOT NULL, outcome varchar(20) NOT NULL, ip_address inet, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE api_rate_limits (bucket_hash char(64) PRIMARY KEY, hits integer NOT NULL CHECK(hits>0), window_started_at timestamptz NOT NULL);
CREATE INDEX api_rate_limits_window_idx ON api_rate_limits(window_started_at);
CREATE INDEX auth_events_recent_idx ON auth_events(created_at DESC);
CREATE TABLE tasks (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title varchar(160) NOT NULL, practice_area varchar(100) NOT NULL,
 status task_status NOT NULL DEFAULT 'DRAFT', version integer NOT NULL DEFAULT 1, opens_at timestamptz, due_at timestamptz,
 created_by uuid NOT NULL REFERENCES users(id), created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
 CHECK(due_at IS NULL OR opens_at IS NULL OR due_at>opens_at)
);
CREATE INDEX tasks_status_schedule_idx ON tasks(status,opens_at,due_at);
CREATE TABLE task_versions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), task_id uuid NOT NULL REFERENCES tasks(id) ON DELETE RESTRICT,
 version integer NOT NULL, blocks jsonb NOT NULL, rubric jsonb NOT NULL DEFAULT '[]', model_answer jsonb,
 model_answer_release varchar(32) CHECK(model_answer_release IN ('AFTER_SUBMISSION','AFTER_DEADLINE','MANUAL')),
 created_by uuid NOT NULL REFERENCES users(id), created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(task_id,version)
);
CREATE TABLE task_markers (
 task_id uuid NOT NULL REFERENCES tasks(id) ON DELETE CASCADE, marker_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
 assigned_by uuid REFERENCES users(id) ON DELETE SET NULL, assigned_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(task_id,marker_user_id)
);
CREATE INDEX task_markers_marker_idx ON task_markers(marker_user_id,task_id);
CREATE TABLE membership_plans (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), plan_months integer NOT NULL UNIQUE CHECK(plan_months IN (6,12)),
 display_name varchar(80) NOT NULL, amount_cents integer NOT NULL CHECK(amount_cents>0), currency char(3) NOT NULL DEFAULT 'ZAR',
 active boolean NOT NULL DEFAULT true, updated_by uuid REFERENCES users(id), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE orders (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), member_id uuid NOT NULL REFERENCES users(id), plan_months integer NOT NULL CHECK(plan_months IN (6,12)), plan_id uuid REFERENCES membership_plans(id),
 amount_cents integer NOT NULL CHECK(amount_cents>0), currency char(3) NOT NULL DEFAULT 'ZAR', terms_version varchar(40) NOT NULL,
 payment_reference varchar(40) NOT NULL UNIQUE, status order_status NOT NULL DEFAULT 'AWAITING_PROOF', proof_storage_key text, proof_mime varchar(80), proof_size integer, proof_received_at timestamptz, reviewed_by uuid REFERENCES users(id),
 reviewed_at timestamptz, review_note text, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX orders_review_queue_idx ON orders(status,created_at);
CREATE TABLE entitlements (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), member_id uuid NOT NULL REFERENCES users(id), order_id uuid REFERENCES orders(id),
 platform_starts_at timestamptz, platform_ends_at timestamptz, practical_starts_at timestamptz, practical_ends_at timestamptz,
 provisional_until timestamptz, created_by uuid REFERENCES users(id), created_at timestamptz NOT NULL DEFAULT now(),
 CHECK(platform_ends_at IS NULL OR platform_starts_at IS NULL OR platform_ends_at>platform_starts_at),
 CHECK(practical_ends_at IS NULL OR practical_starts_at IS NULL OR practical_ends_at>practical_starts_at)
);
CREATE INDEX entitlement_member_period_idx ON entitlements(member_id,practical_ends_at);
CREATE UNIQUE INDEX entitlements_order_unique_idx ON entitlements(order_id) WHERE order_id IS NOT NULL;
CREATE TABLE submissions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), task_id uuid NOT NULL REFERENCES tasks(id), member_id uuid NOT NULL REFERENCES users(id),
 status submission_status NOT NULL DEFAULT 'DRAFT', answer text NOT NULL DEFAULT '', feedback text, submitted_at timestamptz, is_late boolean NOT NULL DEFAULT false,
 marked_by uuid REFERENCES users(id), marked_at timestamptz, feedback_released_at timestamptz,
 review_started_at timestamptz, review_seconds integer NOT NULL DEFAULT 0 CHECK(review_seconds>=0),
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX submission_once_per_task ON submissions(task_id,member_id);
CREATE INDEX submission_marking_queue_idx ON submissions(status,submitted_at);
CREATE TABLE rubric_scores (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), submission_id uuid NOT NULL REFERENCES submissions(id) ON DELETE CASCADE,
 criterion varchar(120) NOT NULL, score smallint NOT NULL CHECK(score BETWEEN 1 AND 4), comment varchar(1000) NOT NULL DEFAULT '', scored_by uuid NOT NULL REFERENCES users(id), UNIQUE(submission_id,criterion)
);
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public;
CREATE TABLE audit_events (
 id bigserial PRIMARY KEY, actor_user_id uuid, action varchar(100) NOT NULL,
 entity_type varchar(80) NOT NULL, entity_id uuid, metadata jsonb NOT NULL DEFAULT '{}', created_at timestamptz NOT NULL DEFAULT now(), previous_hash char(64), event_hash char(64)
);
CREATE INDEX audit_events_entity_idx ON audit_events(entity_type,entity_id,created_at);
CREATE OR REPLACE FUNCTION audit_events_chain_insert() RETURNS trigger LANGUAGE plpgsql SET search_path=public,extensions,pg_catalog AS $$
DECLARE prior char(64); payload text;
BEGIN
 PERFORM pg_advisory_xact_lock(78234121,1);
 SELECT event_hash INTO prior FROM audit_events ORDER BY id DESC LIMIT 1;
 NEW.previous_hash:=prior;
 payload:=concat_ws(chr(31),coalesce(NEW.actor_user_id::text,''),NEW.action,NEW.entity_type,coalesce(NEW.entity_id::text,''),NEW.metadata::text,to_char(NEW.created_at AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.US"Z"'),coalesce(prior,''));
 NEW.event_hash:=encode(digest(convert_to(payload,'UTF8'),'sha256'),'hex');
 RETURN NEW;
END $$;
CREATE TRIGGER audit_events_chain_insert_trg BEFORE INSERT ON audit_events FOR EACH ROW EXECUTE FUNCTION audit_events_chain_insert();
CREATE OR REPLACE FUNCTION audit_events_reject_mutation() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN RAISE EXCEPTION 'audit events are append-only' USING ERRCODE='55000'; END $$;
CREATE TRIGGER audit_events_append_only_trg BEFORE UPDATE OR DELETE ON audit_events FOR EACH ROW EXECUTE FUNCTION audit_events_reject_mutation();
CREATE OR REPLACE FUNCTION audit_events_verify_chain() RETURNS boolean LANGUAGE sql STABLE SET search_path=public,extensions,pg_catalog AS $$
 WITH prior AS (
  SELECT a.*,lag(event_hash) OVER(ORDER BY id) AS expected_previous FROM audit_events a
 ), calculated AS (
  SELECT *,encode(digest(convert_to(concat_ws(chr(31),coalesce(actor_user_id::text,''),action,entity_type,coalesce(entity_id::text,''),metadata::text,to_char(created_at AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.US"Z"'),coalesce(expected_previous,'')),'UTF8'),'sha256'),'hex') AS expected_hash FROM prior
 )
 SELECT coalesce(bool_and(previous_hash IS NOT DISTINCT FROM expected_previous AND event_hash=expected_hash),true) FROM calculated
$$;
CREATE TABLE privacy_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
 request_type varchar(24) NOT NULL CHECK(request_type IN ('DELETION')),
 status varchar(24) NOT NULL DEFAULT 'PENDING' CHECK(status IN ('PENDING','IN_REVIEW','COMPLETED','DECLINED')),
 reason varchar(1000) NOT NULL DEFAULT '', resolution_note varchar(1000) NOT NULL DEFAULT '',
 requested_at timestamptz NOT NULL DEFAULT now(), resolved_at timestamptz, resolved_by uuid REFERENCES users(id)
);
CREATE INDEX privacy_requests_queue_idx ON privacy_requests(status,requested_at);
CREATE UNIQUE INDEX privacy_request_one_open_per_user ON privacy_requests(user_id) WHERE status IN ('PENDING','IN_REVIEW');
CREATE TABLE email_tokens (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 purpose varchar(24) NOT NULL CHECK(purpose IN ('VERIFY_EMAIL','RESET_PASSWORD')), token_hash char(64) NOT NULL UNIQUE,
 expires_at timestamptz NOT NULL, consumed_at timestamptz, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX email_tokens_user_purpose_idx ON email_tokens(user_id,purpose,expires_at DESC);
CREATE TABLE email_outbox (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), recipient varchar(254) NOT NULL, template varchar(100) NOT NULL,
 payload jsonb NOT NULL DEFAULT '{}', encrypted_payload text NOT NULL, payload_iv varchar(32) NOT NULL, payload_tag varchar(32) NOT NULL,
 status varchar(20) NOT NULL DEFAULT 'PENDING' CHECK(status IN ('PENDING','SENDING','SENT','FAILED')),
 attempts smallint NOT NULL DEFAULT 0, next_attempt_at timestamptz NOT NULL DEFAULT now(), sending_at timestamptz, sent_at timestamptz, last_error text,
 created_at timestamptz NOT NULL DEFAULT now(), dedupe_key text UNIQUE
);
CREATE INDEX email_outbox_pending_idx ON email_outbox(status,next_attempt_at) WHERE status='PENDING';

-- The application is served through the trusted API only. Keep Supabase Data API roles
-- out of these tables; the server connects with its private database credential.
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE mfa_recovery_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE auth_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE api_rate_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_markers ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE membership_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE entitlements ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE rubric_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE privacy_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_outbox ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
    EXECUTE 'REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon';
    EXECUTE 'REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM anon';
    EXECUTE 'ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM anon';
    EXECUTE 'ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON SEQUENCES FROM anon';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
    EXECUTE 'REVOKE ALL ON ALL TABLES IN SCHEMA public FROM authenticated';
    EXECUTE 'REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM authenticated';
    EXECUTE 'ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON TABLES FROM authenticated';
    EXECUTE 'ALTER DEFAULT PRIVILEGES IN SCHEMA public REVOKE ALL ON SEQUENCES FROM authenticated';
  END IF;
END $$;
