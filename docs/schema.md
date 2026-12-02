# GitSummarizer — Database Schema

## Tables

### search_history

| Column       | Type       | Notes                     |
| ------------ | ---------- | ------------------------- |
| id           | INTEGER PK | auto-increment            |
| user_id      | INTEGER FK | nullable                  |
| repo_url     | TEXT       | required                  |
| owner        | TEXT       | parsed from URL           |
| repo_name    | TEXT       | parsed from URL           |
| commit_hash  | TEXT       | nullable                  |
| summary_json | TEXT       | AI summary as JSON string |
| created_at   | TEXT       | default now               |

### saved_summaries

| Column       | Type       | Notes                     |
| ------------ | ---------- | ------------------------- |
| id           | INTEGER PK | auto-increment            |
| user_id      | INTEGER FK | nullable                  |
| repo_url     | TEXT       | required                  |
| title        | TEXT       | user-friendly title       |
| summary_json | TEXT       | AI summary as JSON string |
| created_at   | TEXT       | default now               |

### users (optional for MVP)

| Column     | Type        | Notes          |
| ---------- | ----------- | -------------- |
| id         | INTEGER PK  | auto-increment |
| username   | TEXT UNIQUE | nullable       |
| email      | TEXT UNIQUE | nullable       |
| created_at | TEXT        | default now    |

## Model Functions

### searchHistory.model.js

- create({ userId, repoUrl, owner, repoName, commitHash, summary })` → returns id
- findByUser(userId)` → array
- findByRepo(repoUrl)` → array
- deleteById(id)` → { changes }

### savedSummary.model.js

- create({ userId, repoUrl, title, summary })` → returns id
- findByUser(userId)` → array
- deleteById(id)` → { changes }
