# Google Ads OAuth 2.0 Implementation Notes

## Overview

This document provides technical details about the Google Ads OAuth 2.0 implementation.

## Architecture

### OAuth Flow

1. **Start Endpoint** (`/api/auth/google-ads/start`)
   - Initializes OAuth client with credentials from environment variables
   - Generates authorization URL with appropriate scopes
   - Returns URL to frontend for user redirection

2. **Callback Endpoint** (`/api/auth/google-ads/callback`)
   - Receives authorization code from Google
   - Exchanges code for access and refresh tokens
   - Stores tokens securely in database
   - Redirects user back to main page with success/error status

3. **Status Endpoint** (`/api/auth/google-ads/status`)
   - Checks if tokens exist in database
   - Validates token expiration status
   - Returns connection status to frontend

### Database Schema

The `google_ads_tokens` table stores:
- Access tokens (encrypted in production)
- Refresh tokens for token renewal
- Expiry dates for token validation
- Metadata (scopes, token type)
- Timestamps for auditing

### Security Features

- Tokens stored in database (not in browser storage)
- OAuth state parameter could be added for CSRF protection (future enhancement)
- Environment variables for sensitive credentials
- Logging for audit trails
- Error messages sanitized for user display

### UI Components

The main page (`/app/page.tsx`) provides:
- Real-time connection status display
- One-click OAuth initiation
- Success/error notifications
- Token expiration warnings
- Step-by-step flow instructions

## Configuration

### Required Environment Variables

```
GOOGLE_CLIENT_ID - OAuth Client ID from Google Cloud Console
GOOGLE_CLIENT_SECRET - OAuth Client Secret
GOOGLE_REDIRECT_URI - Callback URL (must match Google Console)
DATABASE_URL - Database connection string
```

### OAuth Scopes

- `https://www.googleapis.com/auth/adwords` - Full Google Ads API access

This scope provides:
- Read and write access to Google Ads campaigns
- Account management capabilities
- Reporting and analytics access

## Error Handling

### Common Errors

1. **Missing Configuration**
   - Caught early in OAuth client initialization
   - Clear error messages guide user to fix environment variables

2. **OAuth Errors**
   - Access denied by user
   - Invalid credentials
   - Scope issues
   - All logged and displayed appropriately

3. **Database Errors**
   - Connection failures
   - Write errors
   - Handled gracefully with user feedback

### Logging Strategy

All endpoints log:
- Operation start with context
- Success confirmations
- Detailed error information
- Uses console.log/error (can be upgraded to proper logging service)

## Development vs Production

### Current Implementation (Development)

- SQLite database (file-based)
- Console logging
- Plain text token storage
- Single user support

### Recommended Production Enhancements

1. **Database**
   - Migrate to PostgreSQL or MySQL
   - Add connection pooling
   - Implement proper backup strategy

2. **Security**
   - Encrypt tokens at rest
   - Add user authentication (Auth0, NextAuth.js, etc.)
   - Implement CSRF protection with state parameter
   - Add rate limiting
   - Use secure session management

3. **Logging**
   - Integrate proper logging service (Winston, Pino)
   - Set up error tracking (Sentry, Rollbar)
   - Add performance monitoring

4. **Token Management**
   - Implement automatic token refresh
   - Add token revocation endpoint
   - Handle multiple user accounts
   - Add token expiry notifications

5. **Infrastructure**
   - Use environment-specific configs
   - Set up proper secrets management (AWS Secrets Manager, etc.)
   - Add health check endpoints
   - Implement graceful shutdown

## Testing Recommendations

### Manual Testing Steps

1. Verify OAuth start endpoint returns valid URL
2. Complete full OAuth flow with Google account
3. Check token storage in database (use Prisma Studio)
4. Verify status endpoint shows correct connection state
5. Test error scenarios (denied access, invalid credentials)

### Automated Testing (Future)

- Unit tests for OAuth client configuration
- Integration tests for database operations
- E2E tests for full OAuth flow
- API endpoint tests

## API Documentation

### GET /api/auth/google-ads/start

**Description:** Initiates OAuth flow

**Response:**
```json
{
  "url": "https://accounts.google.com/o/oauth2/v2/auth?...",
  "success": true
}
```

**Error Response:**
```json
{
  "error": "Failed to initiate OAuth flow",
  "message": "Missing Google OAuth configuration...",
  "success": false
}
```

### GET /api/auth/google-ads/callback

**Description:** Handles OAuth callback

**Query Parameters:**
- `code` (required): Authorization code from Google
- `error` (optional): Error from Google OAuth

**Behavior:**
- On success: Redirects to `/?success=true`
- On error: Redirects to `/?error={message}`

### GET /api/auth/google-ads/status

**Description:** Returns current token status

**Response:**
```json
{
  "connected": true,
  "isExpired": false,
  "createdAt": "2023-10-16T12:00:00.000Z",
  "updatedAt": "2023-10-16T12:00:00.000Z"
}
```

## Troubleshooting

### Common Issues

1. **"Missing Google OAuth configuration" error**
   - Solution: Check `.env` file exists and has correct values

2. **"No authorization code provided" in callback**
   - Solution: Check redirect URI matches exactly in Google Console

3. **Database connection errors**
   - Solution: Run `npm run db:push` to initialize database

4. **Build errors with ESLint**
   - Solution: Use HTML entities (&quot;, &apos;) in JSX strings

## Future Enhancements

### Phase 1: Security & Reliability
- Add CSRF protection with state parameter
- Implement token encryption
- Add automatic token refresh
- Set up proper error monitoring

### Phase 2: User Management
- Implement user authentication
- Support multiple Google Ads accounts per user
- Add account switching functionality
- Create admin dashboard

### Phase 3: Features
- Add Google Ads API integration examples
- Create campaign management interface
- Add reporting and analytics views
- Implement webhook notifications

### Phase 4: Scale & Performance
- Migrate to scalable database
- Add caching layer
- Implement rate limiting
- Add load balancing support
