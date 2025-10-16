# Google Ads OAuth 2.0 Flow Documentation

## Overview

This document explains the OAuth 2.0 implementation for Google Ads API integration.

## Flow Diagram

```
User → Click "Connect Google Ads" Button
  ↓
Browser → GET /api/auth/google-ads/start
  ↓
Server → Generate OAuth URL with scopes
  ↓
Browser → Redirect to Google OAuth Consent Screen
  ↓
User → Authorize Application
  ↓
Google → Redirect to /api/auth/google-ads/callback?code=XXXX
  ↓
Server → Exchange code for tokens
  ↓
Server → Store tokens in database
  ↓
Browser → Redirect to home page with success message
  ↓
User → See connection status
```

## Endpoints

### 1. Start OAuth Flow (`/api/auth/google-ads/start`)

**Purpose**: Initiates the OAuth flow by redirecting users to Google's consent screen.

**Request**:
- Method: GET
- No parameters required

**Process**:
1. Validates environment variables (CLIENT_ID, CLIENT_SECRET, REDIRECT_URI)
2. Creates OAuth2Client instance
3. Generates authorization URL with:
   - `access_type: 'offline'` - To get refresh token
   - `scope: ['https://www.googleapis.com/auth/adwords']` - Google Ads API access
   - `prompt: 'consent'` - Force consent screen for refresh token

**Response**:
- Success: 302 redirect to Google OAuth URL
- Error: 500 JSON response with error details

**Example OAuth URL**:
```
https://accounts.google.com/o/oauth2/v2/auth
  ?client_id=YOUR_CLIENT_ID
  &redirect_uri=http://localhost:3000/api/auth/google-ads/callback
  &response_type=code
  &scope=https://www.googleapis.com/auth/adwords
  &access_type=offline
  &prompt=consent
```

### 2. Handle OAuth Callback (`/api/auth/google-ads/callback`)

**Purpose**: Receives authorization code from Google and exchanges it for tokens.

**Request**:
- Method: GET
- Query Parameters:
  - `code`: Authorization code (on success)
  - `error`: Error description (on failure)

**Process**:
1. Check for error parameter → redirect to home with error
2. Validate code parameter exists
3. Exchange code for tokens using OAuth2Client.getToken()
4. Delete any existing tokens (single-user application)
5. Store new tokens in database:
   - Access token (required)
   - Refresh token (if provided)
   - Expiry date
   - Scope and token type
6. Log token information (without exposing sensitive data)

**Response**:
- Success: 302 redirect to `/?success=true`
- Error: 302 redirect to `/?error={errorMessage}`

**Token Storage Schema**:
```typescript
{
  id: string (UUID)
  accessToken: string
  refreshToken: string | null
  expiryDate: bigint | null
  scope: string | null
  tokenType: string | null
  createdAt: DateTime
  updatedAt: DateTime
}
```

### 3. Check Token Status (`/api/auth/google-ads/status`)

**Purpose**: Returns current connection status and token information.

**Request**:
- Method: GET
- No parameters required

**Process**:
1. Query database for latest token
2. Check if token exists
3. Calculate if token is expired
4. Return status information

**Response**:
- Success: 200 JSON with status
  ```json
  {
    "connected": true,
    "hasRefreshToken": true,
    "isExpired": false,
    "createdAt": "2025-10-16T21:43:18.000Z",
    "expiryDate": 1729201398000
  }
  ```
- Not connected:
  ```json
  {
    "connected": false
  }
  ```
- Error: 500 JSON with error message

## Security Considerations

### Environment Variables
- All sensitive credentials stored in `.env`
- Never commit `.env` to version control
- Validate all environment variables on startup

### Token Storage
- Tokens encrypted at rest (database level)
- Access tokens never exposed in logs
- Only minimal token info logged (existence, not values)
- Database uses parameterized queries (Prisma ORM)

### OAuth Configuration
- `access_type: 'offline'` ensures refresh token is provided
- `prompt: 'consent'` forces consent screen to guarantee refresh token
- Redirect URI must match exactly what's configured in Google Cloud Console

### Error Handling
- Errors logged server-side with full details
- Only sanitized error messages returned to client
- No stack traces exposed in production

## Google Ads API Scopes

The application requests the following scope:

- `https://www.googleapis.com/auth/adwords`
  - Full access to Google Ads API
  - Required for reading and managing Google Ads campaigns

### Additional Scopes (if needed)

For read-only access:
- `https://www.googleapis.com/auth/adwords.readonly`

## Token Refresh Strategy

### Current Implementation
- Tokens stored with expiry date
- Status endpoint checks if token is expired
- User must manually reconnect if expired

### Future Enhancement (Production Ready)
```typescript
// Example token refresh implementation
async function refreshAccessToken(refreshToken: string) {
  const oauth2Client = getOAuth2Client();
  oauth2Client.setCredentials({ refresh_token: refreshToken });
  
  const { credentials } = await oauth2Client.refreshAccessToken();
  
  // Update database with new tokens
  await prisma.googleAdsToken.update({
    where: { id: tokenId },
    data: {
      accessToken: credentials.access_token!,
      expiryDate: credentials.expiry_date ? BigInt(credentials.expiry_date) : null,
    },
  });
  
  return credentials;
}
```

## Testing the Flow

### Prerequisites
1. Google Cloud Console project configured
2. OAuth 2.0 credentials created
3. Redirect URI authorized: `http://localhost:3000/api/auth/google-ads/callback`
4. Environment variables configured

### Manual Testing Steps

1. **Start the application**:
   ```bash
   npm run dev
   ```

2. **Visit home page**: http://localhost:3000
   - Should show "Not Connected" status

3. **Click "Connect Google Ads" button**:
   - Browser redirects to `/api/auth/google-ads/start`
   - Immediately redirects to Google consent screen

4. **Authorize the application**:
   - Select Google account
   - Review permissions
   - Click "Allow"

5. **Verify callback**:
   - Browser redirects to callback endpoint
   - Tokens exchanged and stored
   - Browser redirects to home page with success message

6. **Check connection status**:
   - Status should show "Connected"
   - Display creation time and expiry date
   - Show refresh token availability

### Testing Error Scenarios

1. **Missing environment variables**:
   - Remove GOOGLE_CLIENT_ID from .env
   - Try to start OAuth flow
   - Should see error message

2. **Invalid authorization code**:
   - Manually visit: `/api/auth/google-ads/callback?code=invalid`
   - Should redirect to home with error

3. **User denies access**:
   - Click "Connect Google Ads"
   - Click "Deny" on consent screen
   - Should redirect to home with error

## Troubleshooting

### "redirect_uri_mismatch" Error
- Verify redirect URI in Google Cloud Console matches `.env` exactly
- Common issue: http vs https, trailing slash

### No Refresh Token Received
- Make sure `prompt: 'consent'` is set
- User might need to revoke previous access and re-authorize
- First authorization always provides refresh token

### Token Expired Issues
- Check system clock is synchronized
- Verify expiry_date is being stored correctly
- Implement automatic refresh before implementing production features

### Database Connection Errors
- Run `npx prisma generate` to ensure Prisma Client is generated
- Run `npx prisma migrate dev` to apply migrations
- Check DATABASE_URL in `.env`

## Production Deployment

### Environment Changes
1. Update redirect URI to production domain
2. Switch to PostgreSQL database
3. Enable HTTPS (required by Google OAuth)
4. Set NODE_ENV=production
5. Implement token refresh automation
6. Add proper session management
7. Implement multi-user support if needed

### Database Migration to PostgreSQL

1. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. Update `.env`:
   ```
   DATABASE_URL="postgresql://user:password@host:5432/database?schema=public"
   ```

3. Run migrations:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

### Google Cloud Console Configuration
1. Add production redirect URI to authorized redirect URIs
2. Verify OAuth consent screen is configured for external users
3. Consider OAuth verification process if publishing publicly
4. Set up quota monitoring for API usage

## References

- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Google Ads API OAuth Guide](https://developers.google.com/google-ads/api/docs/oauth/overview)
- [google-auth-library NPM Package](https://www.npmjs.com/package/google-auth-library)
- [Next.js API Routes Documentation](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Prisma Documentation](https://www.prisma.io/docs)
