CREATE TABLE staff_invitations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 email varchar(254) NOT NULL,
 display_name varchar(120) NOT NULL DEFAULT '',
 role user_role NOT NULL CHECK(role IN ('MARKER','ADMIN')),
 token_hash char(64) NOT NULL UNIQUE,
 invited_by uuid NOT NULL REFERENCES users(id),
 created_at timestamptz NOT NULL DEFAULT now(),
 sent_at timestamptz NOT NULL DEFAULT now(),
 expires_at timestamptz NOT NULL,
 accepted_at timestamptz,
 cancelled_at timestamptz
);
CREATE UNIQUE INDEX staff_invitation_pending_email_idx ON staff_invitations(lower(email)) WHERE accepted_at IS NULL AND cancelled_at IS NULL;
CREATE INDEX staff_invitation_active_idx ON staff_invitations(expires_at DESC) WHERE accepted_at IS NULL AND cancelled_at IS NULL;
CREATE TABLE entitlement_overrides (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 member_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
 scope varchar(20) NOT NULL CHECK(scope IN ('PLATFORM','PRACTICAL')),
 status varchar(20) NOT NULL CHECK(status IN ('ACTIVE','SUSPENDED','INACTIVE')),
 starts_at timestamptz,
 ends_at timestamptz,
 reason varchar(300) NOT NULL CHECK(length(btrim(reason)) BETWEEN 10 AND 300),
 changed_by uuid NOT NULL REFERENCES users(id),
 created_at timestamptz NOT NULL DEFAULT now(),
 CHECK(status<>'ACTIVE' OR ends_at IS NOT NULL),
 CHECK(ends_at IS NULL OR starts_at IS NULL OR ends_at>starts_at)
);
CREATE INDEX entitlement_overrides_latest_idx ON entitlement_overrides(member_id,scope,created_at DESC);
ALTER TABLE staff_invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE entitlement_overrides ENABLE ROW LEVEL SECURITY;
