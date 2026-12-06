CREATE TABLE introductions (
  request_id TEXT PRIMARY KEY,
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  language TEXT NOT NULL,
  full_name TEXT NOT NULL,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  purpose TEXT NOT NULL,
  market TEXT NOT NULL,
  referrer TEXT NOT NULL,
  brief TEXT NOT NULL
);
