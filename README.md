# Google Ads OAuth 2.0 Integration

This project implements OAuth 2.0 authentication for Google Ads API, allowing users to securely connect their Google Ads accounts.

## Features

- OAuth 2.0 flow with Google Ads API
- Secure token storage using SQLite and Prisma
- Token status checking
- Automatic token refresh support
- Clean UI with connection status display
- Error handling and logging

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Prisma (SQLite)
- Google Auth Library
- React

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Then update the following variables in `.env`:

- `GOOGLE_CLIENT_ID`: Your Google OAuth Client ID
- `GOOGLE_CLIENT_SECRET`: Your Google OAuth Client Secret
- `GOOGLE_REDIRECT_URI`: The callback URL (default: `http://localhost:3000/api/auth/google-ads/callback`)

### 3. Set Up Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google Ads API
4. Go to "Credentials" and create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:3000/api/auth/google-ads/callback` (for development)
6. Copy the Client ID and Client Secret to your `.env` file

### 4. Initialize Database

```bash
npm run db:generate
npm run db:push
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

### GET `/api/auth/google-ads/start`

Initiates the OAuth flow and returns the authorization URL.

**Response:**
```json
{
  "url": "https://accounts.google.com/o/oauth2/v2/auth?...",
  "success": true
}
```

### GET `/api/auth/google-ads/callback`

Handles the OAuth callback, exchanges the code for tokens, and stores them securely.

**Query Parameters:**
- `code`: Authorization code from Google
- `error`: Error message (if any)

### GET `/api/auth/google-ads/status`

Returns the current token status.

**Response:**
```json
{
  "connected": true,
  "isExpired": false,
  "createdAt": "2023-10-16T12:00:00.000Z",
  "updatedAt": "2023-10-16T12:00:00.000Z"
}
```

## OAuth Scopes

The application requests the following scope:
- `https://www.googleapis.com/auth/adwords`: Full access to Google Ads API

## Database Schema

The application uses a single table `google_ads_tokens` to store OAuth tokens:

- `id`: Primary key
- `userId`: User identifier (optional, for multi-user support)
- `accessToken`: OAuth access token
- `refreshToken`: OAuth refresh token (for token renewal)
- `expiryDate`: Token expiration timestamp
- `scope`: Granted OAuth scopes
- `tokenType`: Token type (usually "Bearer")
- `createdAt`: Record creation timestamp
- `updatedAt`: Record last update timestamp

## Security Considerations

- Tokens are stored in a SQLite database (for development)
- For production, consider:
  - Using a more robust database (PostgreSQL, MySQL)
  - Implementing user authentication
  - Adding encryption for sensitive token data
  - Setting up proper access controls
  - Using environment-specific configurations

## Error Handling

The application includes comprehensive error handling:
- OAuth errors are logged and displayed to users
- Missing configuration errors are caught early
- Database errors are handled gracefully
- All errors are logged with contextual information

## Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint
- `npm run db:generate`: Generate Prisma client
- `npm run db:push`: Push schema changes to database
- `npm run db:migrate`: Create and run migrations
- `npm run db:studio`: Open Prisma Studio

## License

MIT
