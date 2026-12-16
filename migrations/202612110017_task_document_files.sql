CREATE TABLE task_document_files (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 task_id uuid NOT NULL,
 task_version integer NOT NULL,
 block_index integer NOT NULL CHECK (block_index >= 0 AND block_index < 40),
 file_order integer NOT NULL DEFAULT 0 CHECK (file_order >= 0 AND file_order < 10),
 storage_key text NOT NULL,
 original_name text NOT NULL,
 mime_type text NOT NULL CHECK (mime_type IN ('application/pdf','application/vnd.openxmlformats-officedocument.wordprocessingml.document')),
 size_bytes integer NOT NULL CHECK (size_bytes > 0 AND size_bytes <= 8388608),
 uploaded_by uuid NOT NULL REFERENCES users(id),
 created_at timestamptz NOT NULL DEFAULT now(),
 FOREIGN KEY (task_id,task_version) REFERENCES task_versions(task_id,version) ON DELETE CASCADE,
 UNIQUE(task_id,task_version,block_index,file_order),
 CHECK (position('/' in original_name)=0 AND position(chr(92) in original_name)=0)
);
CREATE INDEX task_document_files_version_idx ON task_document_files(task_id,task_version);
ALTER TABLE task_document_files ENABLE ROW LEVEL SECURITY;
