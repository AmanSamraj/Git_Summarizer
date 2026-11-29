CREATE TABLE IF NOT EXISTS users (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  username    TEXT UNIQUE,
  email       TEXT UNIQUE,
  created_at  TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS search_history (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER,
  repo_url     TEXT NOT NULL,
  owner        TEXT NOT NULL,
  repo_name    TEXT NOT NULL,
  commit_hash  TEXT,
  summary_json TEXT,
  created_at   TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS saved_summaries (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER,
  repo_url     TEXT NOT NULL,
  title        TEXT,
  summary_json TEXT NOT NULL,
  created_at   TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_history_user ON search_history(user_id);
CREATE INDEX IF NOT EXISTS idx_history_repo ON search_history(repo_url);
CREATE INDEX IF NOT EXISTS idx_saved_user   ON saved_summaries(user_id);