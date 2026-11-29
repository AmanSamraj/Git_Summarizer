CREATE TABLE IF NOT EXISTS users (
  id          SERIAL PRIMARY KEY,
  username    TEXT UNIQUE,
  email       TEXT UNIQUE,
  created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS search_history (
  id           SERIAL PRIMARY KEY,
  user_id      INTEGER,
  repo_url     TEXT NOT NULL,
  owner        TEXT NOT NULL,
  repo_name    TEXT NOT NULL,
  commit_hash  TEXT,
  summary_json JSONB,
  created_at   TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS saved_summaries (
  id           SERIAL PRIMARY KEY,
  user_id      INTEGER,
  repo_url     TEXT NOT NULL,
  title        TEXT,
  summary_json JSONB NOT NULL,
  created_at   TIMESTAMP DEFAULT NOW(),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_history_user ON search_history(user_id);
CREATE INDEX IF NOT EXISTS idx_history_repo ON search_history(repo_url);
CREATE INDEX IF NOT EXISTS idx_saved_user   ON saved_summaries(user_id);