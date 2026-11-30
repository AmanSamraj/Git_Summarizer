CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    github_username VARCHAR(100) UNIQUE,
    name VARCHAR(150),
    email VARCHAR(255) UNIQUE,
    avatar_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS search_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    repository_name VARCHAR(255) NOT NULL,
    repository_url TEXT NOT NULL,
    summary JSONB,
    status VARCHAR(30) NOT NULL DEFAULT 'completed',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS saved_summaries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    search_history_id UUID REFERENCES search_history(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    summary JSONB NOT NULL,
    repository_name VARCHAR(255),
    repository_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_search_history_user_id
ON search_history(user_id);

CREATE INDEX IF NOT EXISTS idx_search_history_created_at
ON search_history(created_at DESC);

CREATE INDEX IF NOT EXISTS idx_saved_summaries_user_id
ON saved_summaries(user_id);

CREATE INDEX IF NOT EXISTS idx_saved_summaries_created_at
ON saved_summaries(created_at DESC);