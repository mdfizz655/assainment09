# DriveFleet Frontend (Next.js)

## Setup & Run

1. Install dependencies:
```
npm install
```

2. Configure `.env.local`:
```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=any_random_strong_string
GOOGLE_CLIENT_ID=from_google_cloud_console
GOOGLE_CLIENT_SECRET=from_google_cloud_console
API_URL=http://localhost:8000
NEXT_PUBLIC_API_URL=http://localhost:8000
```

3. Run locally:
```
npm run dev   # http://localhost:3000
```

## Deploy to Vercel

Add these environment variables in Vercel dashboard:

| Key | Value |
|-----|-------|
| NEXTAUTH_URL | https://your-app.vercel.app |
| NEXTAUTH_SECRET | random strong string |
| GOOGLE_CLIENT_ID | from Google Cloud Console |
| GOOGLE_CLIENT_SECRET | from Google Cloud Console |
| API_URL | https://your-api.onrender.com |
| NEXT_PUBLIC_API_URL | https://your-api.onrender.com |
