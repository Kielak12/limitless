-- D1 schema for lead-form
CREATE TABLE IF NOT EXISTS lead-form (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT,
  phone TEXT,
  company TEXT,
  website TEXT,
  message TEXT,
  plan TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_lead-form_created ON lead-form(created_at);
