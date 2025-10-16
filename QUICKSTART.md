# Quick Start Guide

Get the Google Ads OAuth Dashboard running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- Google Cloud Console account
- Google Ads account (for testing)

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Google Cloud Console

1. Go to https://console.cloud.google.com
2. Create a new project or select existing one
3. Enable the **Google Ads API**:
   - Go to "APIs & Services" → "Library"
   - Search for "Google Ads API"
   - Click "Enable"

4. Create OAuth 2.0 Credentials:
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "OAuth 2.0 Client ID"
   - Configure OAuth consent screen if prompted:
     - User Type: External (for testing)
     - App name: Google Ads Dashboard (or your choice)
     - User support email: Your email
     - Developer contact: Your email
   - Application type: Web application
   - Name: Google Ads OAuth Client
   - Authorized redirect URIs: `http://localhost:3000/api/auth/google-ads/callback`
   - Click "Create"
   - **Copy the Client ID and Client Secret**

## Step 3: Configure Environment

1. Copy the environment template:
```bash
cp .env.example .env
```

2. Edit `.env` and add your credentials:
```env
GOOGLE_CLIENT_ID=your_actual_client_id_here
GOOGLE_CLIENT_SECRET=your_actual_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google-ads/callback
```

## Step 4: Initialize Database

```bash
npx prisma generate
npx prisma migrate dev
```

## Step 5: Start the Development Server

```bash
npm run dev
```

## Step 6: Test the OAuth Flow

1. Open http://localhost:3000 in your browser
2. Click the **"Connect Google Ads"** button
3. Sign in with your Google account
4. Review and accept the permissions
5. You'll be redirected back with a success message!

## Verify It Works

After connecting, you should see:
- ✓ Connection status showing "Connected"
- Creation timestamp
- Token expiry date
- Refresh token availability

## Next Steps

- Read [README.md](README.md) for detailed documentation
- Review [OAUTH_FLOW.md](OAUTH_FLOW.md) for technical details
- Check the API endpoints at:
  - http://localhost:3000/api/auth/google-ads/status
  - http://localhost:3000/api/auth/google-ads/start
  - http://localhost:3000/api/auth/google-ads/callback

## Troubleshooting

### "redirect_uri_mismatch" error?
- Make sure the redirect URI in `.env` **exactly** matches the one in Google Cloud Console
- Common issues: http vs https, trailing slash

### No Client ID/Secret?
- Check you copied them correctly from Google Cloud Console
- No extra spaces or quotes in `.env` file

### Database errors?
- Run `npx prisma generate` first
- Then run `npx prisma migrate dev`

### OAuth consent screen issues?
- Make sure you've configured the OAuth consent screen
- Add your email as a test user if using External user type

## Need Help?

Check the detailed documentation:
- [README.md](README.md) - Full documentation
- [OAUTH_FLOW.md](OAUTH_FLOW.md) - OAuth flow details

## Production Deployment

Before deploying to production:
1. Switch to PostgreSQL database
2. Update redirect URI to your production domain
3. Enable HTTPS
4. Set `NODE_ENV=production`
5. Review security best practices in README.md
