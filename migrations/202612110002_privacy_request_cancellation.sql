ALTER TABLE privacy_requests DROP CONSTRAINT privacy_requests_status_check;
ALTER TABLE privacy_requests ADD CONSTRAINT privacy_requests_status_check CHECK(status IN ('PENDING','IN_REVIEW','COMPLETED','DECLINED','CANCELLED'));
