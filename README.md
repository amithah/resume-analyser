# AI Resume Analyzer

An AI-assisted resume analysis platform built with React, Vite, TypeScript,
Express, and MongoDB. The existing `dash-tail-starter-kit/` is retained as a
design and component reference; its Next.js runtime is not part of this app.

## Project structure

- `frontend/` — React + Vite client
- `backend/` — Express API and MongoDB integration
- `dash-tail-starter-kit/` — original UI template, kept unchanged

## Development

Requirements: Node.js 20.19+ on Node 20, or Node.js 22+; npm 10+.
Use an even-numbered Node.js LTS release for the best compatibility.

1. Copy `.env.example` to `.env` and set a unique `JWT_SECRET` of at least
   32 characters. Point `MONGODB_URI` at a running MongoDB instance.
2. Install dependencies from the workspace root with `npm install`.
3. Start the frontend with `npm run dev:frontend`.
4. Start the API in another terminal with `npm run dev:backend`.

The API health check is available at `http://localhost:4000/api/health`.
The Vite development server runs at `http://localhost:5173`.

### Deploy to Vercel

Create a Vercel project with the repository root as its project root. The root
`vercel.json` builds the Vite frontend into `frontend/dist`, serves the Express
API from `api/[...path].ts`, and rewrites browser routes to `index.html`.
The API and frontend therefore share the same origin; leave `VITE_API_URL`
unset in Vercel so browser requests use relative `/api/...` URLs.

Set these Vercel environment variables for Preview and Production:

- `MONGODB_URI`, `MONGODB_DATABASE`, and a fresh `JWT_SECRET`
- `OPENAI_API_KEY` and optionally `OPENAI_MODEL`
- `CLIENT_ORIGIN` set to the frontend's Vercel origin
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for shared API rate limits

Use the Vercel Node.js 22 runtime. The API caches its MongoDB connection across
warm invocations. Resume uploads are limited to 4 MB to stay below the
serverless request-body limit; larger-file support should use direct object
storage uploads.

The SPA rewrite explicitly excludes `/api/*`, which is handled by the Express
function. In Vercel, `VITE_API_URL` may be left unset so the frontend uses
same-origin API requests. The local `.env.example` value is only for local
development.

### MongoDB Atlas

In Atlas:

1. Create a database user and a cluster.
2. Add the API host's IP address to Network Access.
3. Copy the connection string and URL-encode the database user's password.
4. Set `MONGODB_URI` to that connection string.
5. Keep `MONGODB_DATABASE=resume-analyzer` to use an application-specific database.

Do not place the Atlas password in `MONGODB_DATABASE`, source control, or URLs
shared in chat. Rotate credentials if they have already been exposed.

### OpenAI analysis

Set `OPENAI_API_KEY` to a valid API key and optionally change
`OPENAI_MODEL`. Resume and job-description text is redacted for common email,
phone, URL, and public-profile identifiers before provider submission. The
provider response is required to contain valid JSON matching the strict
analysis schema; malformed or incompatible provider responses are returned as
errors rather than fabricated fallback results.

Useful checks:

- `npm run typecheck`
- `npm run build`

## Delivery phases

1. Project setup and architecture
2. Frontend layout and reusable components
3. Authentication
4. Resume upload and text extraction
5. AI integration and resume analysis
6. Analysis results dashboard
7. Resume history and user settings
8. Testing, security, and deployment preparation
