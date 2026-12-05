# GitSummarizer

AI-powered GitHub repository summarizer. Instantly generate beginner-friendly project overviews, key features, prerequisites, and release notes from any public GitHub repository.

## Live Demo

- **Frontend**: [https://git-summarizer-amber.vercel.app](https://git-summarizer-amber.vercel.app)
- **Backend API**: [https://git-summarizer-backend-qvh0.onrender.com](https://git-summarizer-backend-qvh0.onrender.com)

## Features

- **Repository Summarization**: Get AI-generated overviews of any public GitHub repo.
- **Commit Digest**: Convert raw commit logs into clear release notes.
- **Search History**: Track your previously searched repositories.
- **Saved Summaries**: Bookmark and save summaries for later.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, hosted on Vercel.
- **Backend**: Node.js, Express.js, hosted on Render.
- **Database**: PostgreSQL (Supabase).
- **AI Integration**: Groq API (Llama 3.3 70B model).

## API Endpoints

- `GET /api/health` - Health check.
- `GET /api/history` - Get user's search history.
- `POST /api/summarize` - Summarize a GitHub repository.
- `GET /api/saved-summaries` - Get saved summaries.
- `POST /api/saved-summaries` - Save a summary.

## Local Development

### Backend

```bash
cd backend
npm install
# Add your .env file (see .env.example)
npm run dev
