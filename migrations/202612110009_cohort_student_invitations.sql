ALTER TABLE staff_invitations DROP CONSTRAINT IF EXISTS staff_invitations_role_check;
ALTER TABLE staff_invitations ADD CONSTRAINT staff_invitations_role_check CHECK(role IN ('MEMBER','MARKER','ADMIN'));
ALTER TABLE staff_invitations ADD COLUMN IF NOT EXISTS cohort_id uuid REFERENCES cohorts(id) ON DELETE RESTRICT;
ALTER TABLE staff_invitations ADD CONSTRAINT staff_invitation_cohort_role_check CHECK((role='MEMBER')=(cohort_id IS NOT NULL));
