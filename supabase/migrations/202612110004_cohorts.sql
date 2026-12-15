CREATE TABLE cohorts (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name varchar(60) NOT NULL CHECK(length(btrim(name)) BETWEEN 2 AND 60),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX cohorts_name_lower_idx ON cohorts(lower(name));
ALTER TABLE users ADD COLUMN cohort_id uuid REFERENCES cohorts(id) ON DELETE RESTRICT;
CREATE INDEX users_cohort_idx ON users(cohort_id) WHERE cohort_id IS NOT NULL;
CREATE TABLE cohort_markers (
 cohort_id uuid NOT NULL REFERENCES cohorts(id) ON DELETE CASCADE,
 marker_user_id uuid NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
 assigned_by uuid REFERENCES users(id) ON DELETE SET NULL,
 assigned_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(cohort_id,marker_user_id)
);
CREATE INDEX cohort_markers_user_idx ON cohort_markers(marker_user_id,cohort_id);
ALTER TABLE tasks ADD COLUMN cohort_id uuid REFERENCES cohorts(id) ON DELETE RESTRICT;
CREATE INDEX tasks_cohort_schedule_idx ON tasks(cohort_id,status,opens_at);
ALTER TABLE cohorts ENABLE ROW LEVEL SECURITY;
ALTER TABLE cohort_markers ENABLE ROW LEVEL SECURITY;
