# Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- Google Cloud Console account
- Google Ads account

## Setup (5 minutes)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable "Google Ads API"
4. Navigate to "APIs & Services" > "Credentials"
5. Click "Create Credentials" > "OAuth 2.0 Client ID"
6. Select "Web application" as application type
7. Add authorized redirect URI: `http://localhost:3000/api/auth/google-ads/callback`
8. Save and copy your Client ID and Client Secret

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
GOOGLE_CLIENT_ID=your_actual_client_id_here
GOOGLE_CLIENT_SECRET=your_actual_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google-ads/callback
NEXT_PUBLIC_APP_URL=http://localhost:3000
DATABASE_URL="file:./dev.db"
```

### 4. Initialize Database

```bash
npm run db:generate
npm run db:push
```

### 5. Start Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Testing the OAuth Flow

1. Click "Connect Google Ads Account" button
2. Sign in with your Google account
3. Grant the requested permissions
4. You'll be redirected back with success message
5. Token status will show "Connected"

## Verify Token Storage

```bash
npm run db:studio
```

This opens Prisma Studio at http://localhost:5555 where you can view stored tokens.

## Troubleshooting

**Problem:** "Missing Google OAuth configuration" error  
**Solution:** Verify `.env` file exists with correct credentials

**Problem:** Redirect URI mismatch error  
**Solution:** Ensure redirect URI in Google Console exactly matches the one in `.env`

**Problem:** Database connection error  
**Solution:** Run `npm run db:push` to create the database

## What's Included

✅ OAuth 2.0 start endpoint (`/api/auth/google-ads/start`)  
✅ OAuth 2.0 callback endpoint (`/api/auth/google-ads/callback`)  
✅ Token status endpoint (`/api/auth/google-ads/status`)  
✅ Secure token storage with Prisma + SQLite  
✅ Clean UI with connection status  
✅ Error handling and logging  
✅ Environment configuration example  

## Next Steps

- Review `IMPLEMENTATION_NOTES.md` for detailed technical information
- Read `README.md` for comprehensive documentation
- Check the database schema in `prisma/schema.prisma`
- Explore the API endpoints in `app/api/auth/google-ads/`

## Production Deployment

Before deploying to production:

1. Use PostgreSQL or MySQL instead of SQLite
2. Implement user authentication
3. Add token encryption
4. Set up proper secrets management
5. Enable CSRF protection
6. Add rate limiting
7. Set up monitoring and error tracking

See `IMPLEMENTATION_NOTES.md` for detailed production recommendations.
