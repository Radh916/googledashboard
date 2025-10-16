# Setup Checklist

Use this checklist to ensure everything is configured correctly.

## ☐ Prerequisites

- [ ] Node.js 18 or higher installed
- [ ] npm or yarn installed
- [ ] Google account with access to Google Cloud Console
- [ ] Google Ads account (optional, for testing the full flow)

## ☐ Google Cloud Console Setup

- [ ] Created or selected a Google Cloud project
- [ ] Enabled Google Ads API in the project
- [ ] Created OAuth 2.0 credentials (Client ID and Secret)
- [ ] Configured OAuth consent screen
- [ ] Added authorized redirect URI: `http://localhost:3000/api/auth/google-ads/callback`
- [ ] Copied Client ID
- [ ] Copied Client Secret

## ☐ Project Setup

- [ ] Cloned/downloaded the repository
- [ ] Ran `npm install` successfully
- [ ] Copied `.env.example` to `.env`
- [ ] Updated `.env` with Google Client ID
- [ ] Updated `.env` with Google Client Secret
- [ ] Verified redirect URI in `.env` matches Google Cloud Console
- [ ] Ran `npx prisma generate` successfully
- [ ] Ran `npx prisma migrate dev` successfully
- [ ] Database file created at `prisma/dev.db`

## ☐ Verification

- [ ] Ran `npm run build` without errors
- [ ] Ran `npm run lint` without errors
- [ ] Ran `npx tsc --noEmit` without errors
- [ ] Started dev server with `npm run dev`
- [ ] Accessed http://localhost:3000 successfully
- [ ] Saw "Not Connected" status on home page

## ☐ OAuth Flow Test

- [ ] Clicked "Connect Google Ads" button
- [ ] Redirected to Google sign-in page
- [ ] Selected Google account
- [ ] Saw OAuth consent screen with correct app name
- [ ] Clicked "Allow" to grant permissions
- [ ] Redirected back to home page
- [ ] Saw "Successfully connected" message
- [ ] Status changed to "Connected"
- [ ] Saw connection timestamp
- [ ] Saw token expiry date
- [ ] Saw "Refresh token available" message

## ☐ API Endpoints Test

- [ ] Can access http://localhost:3000/api/auth/google-ads/status
- [ ] Status endpoint returns JSON with connection info
- [ ] Can trigger reconnect by clicking button again
- [ ] Reconnect flow works successfully

## ☐ Database Verification

- [ ] Can see `prisma/dev.db` file
- [ ] Can run `npx prisma studio` to view database
- [ ] Can see `google_ads_tokens` table
- [ ] Table contains token record with all fields

## ☐ Error Handling Test

- [ ] Test with invalid credentials (see error message)
- [ ] Test by denying OAuth consent (see error message)
- [ ] Test with missing environment variable (see error message)
- [ ] All errors handled gracefully

## ☐ Documentation Review

- [ ] Read README.md for overview
- [ ] Read QUICKSTART.md for setup guide
- [ ] Read OAUTH_FLOW.md for technical details
- [ ] Read IMPLEMENTATION_SUMMARY.md for features
- [ ] Understand project structure

## ☐ Production Preparation (When Ready)

- [ ] Reviewed security considerations in README.md
- [ ] Planned database migration to PostgreSQL
- [ ] Identified production domain for redirect URI
- [ ] Planned HTTPS certificate setup
- [ ] Reviewed Google OAuth app verification requirements
- [ ] Planned token refresh automation implementation
- [ ] Considered multi-user support requirements
- [ ] Reviewed rate limiting needs
- [ ] Planned monitoring and logging strategy

## Common Issues & Solutions

### ❌ "redirect_uri_mismatch"
**Solution**: Ensure redirect URI in `.env` exactly matches Google Cloud Console (including http/https, trailing slash)

### ❌ "Missing required Google OAuth environment variables"
**Solution**: Check all three variables are set in `.env`: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REDIRECT_URI`

### ❌ Database connection errors
**Solution**: Run `npx prisma generate` then `npx prisma migrate dev`

### ❌ No refresh token received
**Solution**: Revoke access in Google account settings and reconnect. Ensure `prompt: 'consent'` is set.

### ❌ Build errors
**Solution**: Delete `node_modules` and `.next` folders, run `npm install` again

### ❌ TypeScript errors
**Solution**: Run `npx prisma generate` to regenerate Prisma types

## ✅ All Set!

If all items are checked, your Google Ads OAuth integration is ready to use!

For questions or issues, refer to:
- README.md - Main documentation
- OAUTH_FLOW.md - OAuth technical details
- QUICKSTART.md - Quick setup guide
- GitHub Issues - Report bugs or request features
