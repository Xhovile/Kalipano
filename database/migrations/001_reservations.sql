CREATE TABLE IF NOT EXISTS reservation_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code VARCHAR(32) NOT NULL UNIQUE,
  idempotency_key UUID NOT NULL UNIQUE,
  guest_name VARCHAR(150) NOT NULL,
  guest_email VARCHAR(254) NOT NULL,
  guest_phone VARCHAR(40),
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guest_count SMALLINT NOT NULL CHECK (guest_count BETWEEN 1 AND 10),
  requested_room_type VARCHAR(32) NOT NULL CHECK (
    requested_room_type IN ('any', 'deluxe_room', 'suite', 'special_assistance_room')
  ),
  assigned_room_count SMALLINT NOT NULL DEFAULT 1 CHECK (assigned_room_count BETWEEN 1 AND 10),
  assigned_room_type VARCHAR(32) CHECK (
    assigned_room_type IS NULL OR
    assigned_room_type IN ('deluxe_room', 'suite', 'special_assistance_room')
  ),
  special_requests VARCHAR(1500),
  privacy_consent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (
    status IN ('pending', 'contacted', 'confirmed', 'declined', 'cancelled')
  ),
  admin_notes VARCHAR(3000),
  notification_status VARCHAR(24) NOT NULL DEFAULT 'not_configured' CHECK (
    notification_status IN ('not_configured', 'sent', 'failed')
  ),
  notification_sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (check_out > check_in),
  CHECK (status <> 'confirmed' OR assigned_room_type IS NOT NULL)
);

ALTER TABLE reservation_requests ALTER COLUMN reference_code TYPE VARCHAR(32);
ALTER TABLE reservation_requests ADD COLUMN IF NOT EXISTS privacy_consent_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
ALTER TABLE reservation_requests ADD COLUMN IF NOT EXISTS assigned_room_count SMALLINT NOT NULL DEFAULT 1;

DO $ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'reservation_requests_assigned_room_count_check'
  ) THEN
    ALTER TABLE reservation_requests ADD CONSTRAINT reservation_requests_assigned_room_count_check
      CHECK (assigned_room_count BETWEEN 1 AND 10);
  END IF;
END $;

CREATE INDEX IF NOT EXISTS reservation_requests_status_created_idx
  ON reservation_requests (status, created_at DESC);

CREATE INDEX IF NOT EXISTS reservation_requests_stay_idx
  ON reservation_requests (assigned_room_type, check_in, check_out)
  WHERE status = 'confirmed';

CREATE TABLE IF NOT EXISTS reservation_events (
  id BIGSERIAL PRIMARY KEY,
  reservation_id UUID NOT NULL REFERENCES reservation_requests(id) ON DELETE CASCADE,
  previous_status VARCHAR(20),
  new_status VARCHAR(20) NOT NULL,
  actor VARCHAR(80) NOT NULL DEFAULT 'admin',
  note VARCHAR(1000),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS reservation_events_reservation_created_idx
  ON reservation_events (reservation_id, created_at DESC);

CREATE TABLE IF NOT EXISTS reservation_rate_limits (
  fingerprint CHAR(64) PRIMARY KEY,
  window_started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  submission_count INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
