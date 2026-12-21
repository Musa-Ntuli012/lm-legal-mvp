# Supabase Storage for private files

Payment proofs, task rubrics, completed rubrics and matter documents are stored in one private Supabase Storage bucket. This is the decision: Supabase hosts both the database and the private files, so there is one project, one credential set, one bill and one inactivity clock to watch.

The application code already does this. `PAYMENT_STORAGE_PROVIDER=supabase` is the production path, and the production preflight refuses to pass unless it is set that way. What follows is the setup and the checks around it.

## 1. Create the bucket

1. In the Supabase project, open Storage and create a bucket named `payment-proofs`, or whatever you set in `PAYMENT_PROOF_BUCKET`.
2. Leave it private. Do not enable public access. Files are served only through authenticated API routes that check the person's role and their access to the specific matter, then stream the bytes.
3. Set the bucket file size limit to at least 8 MB. The application enforces its own limits below that, 4 MB for payment proofs and 8 MB for documents, but a lower bucket limit would reject valid uploads with a confusing error.
4. Do not add storage policies for the service role. The server uses the service role key, which bypasses storage policies. Adding policies would not make the bucket safer and could break uploads.

## 2. Credentials

Set these server side only:

- `SUPABASE_URL`, the project URL.
- `SUPABASE_SERVICE_ROLE_KEY`, the service role key. Treat it as a master key for both the database records and the files.
- `PAYMENT_PROOF_BUCKET`, for example `payment-proofs`.
- `PAYMENT_STORAGE_PROVIDER=supabase`.

The service role key must never appear in frontend code, in a `VITE_` variable, in logs, or in this repository. If it leaks, rotate it in the dashboard and redeploy, because it can read every file in the bucket and every row in the tables.

## 3. What the application guarantees

| Control | Behaviour |
| --- | --- |
| File type | Verified from the file content, not the extension. PDF, JPEG and PNG for payment proofs. PDF and DOCX for rubrics and matter documents. |
| Size | 4 MB for payment proofs, 8 MB for documents. |
| Malware scan | Every upload is scanned before it is written. If the scanner is missing, unreachable, times out or reports an infection, the upload is refused. It fails closed. |
| Access | Downloads go through the API, which checks role, cohort, assignment and, for member facing files, that feedback has been released. |
| URLs | No public or signed URL is ever handed to the browser. Objects are streamed by the API with `Cache-Control: private, no-store`. |
| Cleanup | A file that was stored but whose database row fails to commit is removed again. |

## 4. The scanner

Scanning is configured with `MALWARE_SCAN_URL` and `MALWARE_SCAN_TOKEN`, which point at the ClamAV gateway in `scanner/`. That image runs ClamAV behind a small authenticated HTTP service.

The gateway must be reachable from wherever the API runs, over HTTPS, with a token of at least 32 characters. It must not be public without the token, and payment and legal documents must never be sent to a public scanning service.

If you run the API in a container, run the scanner as its own container beside it and point `MALWARE_SCAN_URL` at the internal hostname. The direct ClamAV socket mode in `CLAMD_HOST` exists for local development only.

## 5. Verification

```
npm run storage:doctor
```

The doctor reports the provider, bucket, storage host and scanner mode without printing credentials. When the provider is supabase, it then does a full round trip:

1. Reads the bucket and confirms it exists and is private.
2. Warns if the bucket size limit is below 8 MB.
3. Uploads a tiny synthetic PDF through the same code path the application uses, so the scanner is exercised.
4. Reads the bytes back and compares checksums.
5. Tries the public object URL and confirms it is refused.
6. Deletes the test file.

Any failure exits with a non zero code and no credentials in the output. Run it against staging and production before inviting anyone in.

## 6. Limits and the pause

| Item | Free plan | Notes |
| --- | --- | --- |
| Storage | 1 GB | Roughly 125 documents at the 8 MB maximum, or several hundred realistic ones. |
| Egress | 5 GB per month | Covers downloads by members and markers at pilot scale. |
| Inactivity | Project pauses after 7 days idle | Uploads and downloads fail while paused, alongside the database. |

The keep alive you add for the database also protects storage, because they are the same project.

## 7. Backups

Objects are not covered by database backups. If the files matter, copy the bucket to somewhere you control on a schedule, for example with the Supabase CLI or a small script using the storage API. A restore you have never tested is not a backup.

## 8. Not verified here

No Supabase project, service role key, bucket or scanner was available while writing this. The bucket settings, the round trip and the pause behaviour have not been exercised against a real project. `npm run storage:doctor` is the command that turns those assumptions into facts, and it should be run before the first real upload.
