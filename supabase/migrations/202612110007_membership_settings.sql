CREATE TABLE membership_plan_versions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 plan_months integer NOT NULL CHECK(plan_months IN (6,12)),
 version_number integer NOT NULL CHECK(version_number>0),
 display_name varchar(80) NOT NULL,
 amount_cents integer NOT NULL CHECK(amount_cents>0),
 currency char(3) NOT NULL DEFAULT 'ZAR',
 changed_by uuid REFERENCES users(id),
 reason varchar(300) NOT NULL DEFAULT 'Initial migrated plan snapshot',
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(plan_months,version_number)
);
INSERT INTO membership_plan_versions(plan_months,version_number,display_name,amount_cents,currency,changed_by,reason,created_at)
 SELECT plan_months,1,display_name,amount_cents,currency,updated_by,'Initial migrated plan snapshot',updated_at FROM membership_plans
 ON CONFLICT(plan_months,version_number) DO NOTHING;
ALTER TABLE orders ADD COLUMN plan_version_id uuid REFERENCES membership_plan_versions(id) ON DELETE RESTRICT;
UPDATE orders o SET plan_version_id=(SELECT v.id FROM membership_plan_versions v WHERE v.plan_months=o.plan_months ORDER BY v.version_number DESC LIMIT 1) WHERE o.plan_version_id IS NULL;
CREATE INDEX orders_plan_version_idx ON orders(plan_version_id);
CREATE TABLE organization_payment_settings (
 id smallint PRIMARY KEY DEFAULT 1 CHECK(id=1),
 bank_name varchar(120) NOT NULL DEFAULT '',
 account_name varchar(120) NOT NULL DEFAULT '',
 account_number varchar(34) NOT NULL DEFAULT '',
 branch_code varchar(12) NOT NULL DEFAULT '',
 account_type varchar(20) NOT NULL DEFAULT 'Cheque' CHECK(account_type IN ('Cheque','Savings','Business')),
 proof_email varchar(254) NOT NULL DEFAULT '',
 terms_version varchar(40) NOT NULL DEFAULT 'draft',
 version integer NOT NULL DEFAULT 1 CHECK(version>0),
 updated_by uuid REFERENCES users(id),
 updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE membership_plan_versions ENABLE ROW LEVEL SECURITY;
ALTER TABLE organization_payment_settings ENABLE ROW LEVEL SECURITY;
