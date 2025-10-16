# Google Ads OAuth 2.0 Dashboard

A Next.js application demonstrating OAuth 2.0 integration with Google Ads API, including secure token storage and management.

## Features

- 🔐 OAuth 2.0 authentication flow for Google Ads
- 🔄 Automatic token refresh capability
- 💾 Secure token storage with Prisma (SQLite for dev, PostgreSQL ready)
- 🎨 Clean, responsive UI
- 📝 Comprehensive error handling and logging
- ✅ Connection status monitoring

## Prerequisites

- Node.js 18+ installed
- Google Cloud Console project with OAuth 2.0 credentials
- Google Ads API access

## Setup

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Configure Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select an existing one
3. Enable the Google Ads API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Configure the OAuth consent screen
6. Add authorized redirect URI: `http://localhost:3000/api/auth/google-ads/callback`
7. Copy the Client ID and Client Secret

### 3. Environment Configuration

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env`:

```env
DATABASE_URL="file:./dev.db"

GOOGLE_CLIENT_ID=your_actual_client_id_here
GOOGLE_CLIENT_SECRET=your_actual_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:3000/api/auth/google-ads/callback

NEXTAUTH_URL=http://localhost:3000
NODE_ENV=development
```

### 4. Initialize Database

```bash
npx prisma generate
npx prisma migrate dev
```

### 5. Run the Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## API Endpoints

### `/api/auth/google-ads/start`
- **Method**: GET
- **Description**: Initiates the OAuth 2.0 flow by redirecting to Google's authorization page
- **Response**: Redirects to Google OAuth consent screen

### `/api/auth/google-ads/callback`
- **Method**: GET
- **Description**: Handles the OAuth callback from Google, exchanges code for tokens, and stores them securely
- **Query Parameters**:
  - `code`: Authorization code from Google
  - `error`: Error message if authorization failed
- **Response**: Redirects to home page with success or error message

### `/api/auth/google-ads/status`
- **Method**: GET
- **Description**: Returns current connection status and token information
- **Response**: JSON object with connection details

## Project Structure

```
.
├── prisma/
│   ├── schema.prisma        # Database schema
│   └── migrations/          # Database migrations
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── auth/
│   │   │       └── google-ads/
│   │   │           ├── start/route.ts      # OAuth start endpoint
│   │   │           ├── callback/route.ts   # OAuth callback endpoint
│   │   │           └── status/route.ts     # Status check endpoint
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page with Connect button
│   └── lib/
│       ├── google-oauth.ts  # Google OAuth client utilities
│       ├── prisma.ts        # Prisma client instance
│       └── logger.ts        # Logging utility
├── .env.example             # Environment variables template
├── .gitignore
├── next.config.js
├── package.json
├── tsconfig.json
└── README.md
```

## Database Schema

The application uses Prisma with SQLite for development. The schema includes:

- `GoogleAdsToken` model for storing OAuth tokens
  - Access token (required)
  - Refresh token (optional)
  - Expiry date
  - Scope and token type
  - Timestamps

## Switching to PostgreSQL (Production)

To switch from SQLite to PostgreSQL:

1. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

2. Update `.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```

3. Run migrations:
```bash
npx prisma migrate dev
```

## Security Considerations

- ✅ Environment variables for sensitive credentials
- ✅ Tokens stored securely in database
- ✅ HTTPS required in production
- ✅ OAuth 2.0 with offline access for refresh tokens
- ✅ Proper error handling without exposing sensitive data

## Error Handling

The application includes comprehensive error handling:
- OAuth flow errors are logged and displayed to users
- Database errors are caught and logged
- Missing environment variables are validated on startup
- All errors are logged with timestamps for debugging

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run prisma:generate` - Generate Prisma Client
- `npm run prisma:migrate` - Run database migrations

### Adding New Features

1. Define new API routes in `src/app/api/`
2. Add shared utilities in `src/lib/`
3. Update Prisma schema if needed
4. Run migrations: `npx prisma migrate dev`

## Troubleshooting

### "Missing required Google OAuth environment variables"
Make sure all environment variables in `.env` are set correctly.

### Database connection errors
Ensure Prisma is initialized: `npx prisma generate`

### OAuth redirect URI mismatch
Verify the redirect URI in Google Cloud Console matches the one in `.env`

## License

ISC

## Support

For issues or questions, please refer to the [Google Ads API documentation](https://developers.google.com/google-ads/api/docs/oauth/overview).
