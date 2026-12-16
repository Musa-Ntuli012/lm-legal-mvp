CREATE TABLE rubric_attachments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 task_id uuid NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
 submission_id uuid REFERENCES submissions(id) ON DELETE CASCADE,
 storage_key text NOT NULL UNIQUE,
 original_name text NOT NULL,
 mime_type text NOT NULL CHECK (mime_type IN ('application/pdf','application/vnd.openxmlformats-officedocument.wordprocessingml.document')),
 size_bytes integer NOT NULL CHECK (size_bytes > 0 AND size_bytes <= 8388608),
 uploaded_by uuid NOT NULL REFERENCES users(id),
 created_at timestamptz NOT NULL DEFAULT now(),
 CHECK (position('/' in original_name)=0 AND position(chr(92) in original_name)=0)
);
CREATE INDEX rubric_attachments_task_idx ON rubric_attachments(task_id) WHERE submission_id IS NULL;
CREATE INDEX rubric_attachments_submission_idx ON rubric_attachments(submission_id) WHERE submission_id IS NOT NULL;
ALTER TABLE rubric_attachments ENABLE ROW LEVEL SECURITY;
CREATE UNIQUE INDEX rubric_attachments_one_task_file ON rubric_attachments(task_id) WHERE submission_id IS NULL;
CREATE UNIQUE INDEX rubric_attachments_one_completed_file ON rubric_attachments(submission_id) WHERE submission_id IS NOT NULL;
