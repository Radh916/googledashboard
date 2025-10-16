# Database Setup

This project uses Prisma as the ORM with SQLite for development and PostgreSQL support for production.

## Database Models

### User
- User/Account management for the application
- Fields: id, email, name, timestamps
- Relations: Has many OAuth tokens and customers

### OAuthToken
- Stores OAuth tokens for Google Ads API authentication
- Fields: id, userId, accessToken, refreshToken, expiryDate, scope, tokenType, timestamps
- Relations: Belongs to User

### Customer
- Google Ads Customer (Account) information
- Fields: id, userId, customerId, descriptiveName, currencyCode, timeZone, managerCustomer, testAccount, timestamps
- Relations: Belongs to User, has many Campaigns

### Campaign
- Google Ads Campaign details
- Fields: id, customerId, campaignId, name, status, advertisingChannelType, biddingStrategy, budget, timestamps
- Relations: Belongs to Customer, has many AdGroups and MetricSnapshots

### AdGroup
- Google Ads Ad Group information
- Fields: id, campaignId, adGroupId, name, status, type, timestamps
- Relations: Belongs to Campaign, has many MetricSnapshots

### MetricSnapshot
- Performance metrics snapshots for campaigns and ad groups
- Core metrics: date, clicks, impressions, costMicros, conversions
- Calculated metrics: ctr (click-through rate), cpa (cost per acquisition), roas (return on ad spend)
- Relations: Optionally belongs to Campaign and/or AdGroup

## Available Scripts

### Generate Prisma Client
```bash
npm run db:generate
```

### Run Migrations
```bash
npm run db:migrate
```

### Push Schema to Database (without migration)
```bash
npm run db:push
```

### Seed Database
```bash
npm run db:seed
```

### Open Prisma Studio (GUI)
```bash
npm run db:studio
```

## Development Setup

1. Copy the environment example file:
```bash
cp .env.example .env
```

2. Run migrations:
```bash
npm run db:migrate
```

3. Seed the database with test data:
```bash
npm run db:seed
```

## Production Setup

For production, update your `.env` file to use PostgreSQL:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/dbname?schema=public"
```

You'll also need to update the `prisma/schema.prisma` file to use PostgreSQL:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

Then run migrations:

```bash
npm run db:migrate
```

## Repository Pattern

The codebase uses the Repository pattern for data access:

- **Repositories** (`lib/repositories/`): Handle direct database operations
- **Services** (`lib/services/`): Contain business logic and use repositories

### Example Usage

```typescript
import { metricSnapshotService } from '@/lib/services'

// Create a snapshot
const snapshot = await metricSnapshotService.createSnapshot({
  date: new Date(),
  campaignId: 'campaign-id',
  clicks: 100,
  impressions: 1000,
  costMicros: BigInt(50000000), // $50
  conversions: 5,
})

// Get snapshots by date range
const snapshots = await metricSnapshotService.getSnapshotsByDateRange(
  new Date('2024-01-01'),
  new Date('2024-01-31'),
  'campaign-id' // optional
)

// Aggregate metrics
const aggregated = await metricSnapshotService.aggregateMetrics({
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-01-31'),
})
```

## Testing

Run the database test script:

```bash
npx tsx scripts/test-db.ts
```

This script tests:
- Creating snapshots
- Reading snapshots
- Filtering by date range
- Aggregating metrics
- Batch creation
- Deleting snapshots

## Cost Representation

Costs are stored in micros (1,000,000 micros = 1 unit of currency) to maintain precision and match Google Ads API format.

To convert:
- **From currency to micros**: `amount * 1000000`
- **From micros to currency**: `amount / 1000000`

## Metrics Calculation

The service automatically calculates:
- **CTR (Click-Through Rate)**: `(clicks / impressions) * 100`
- **CPA (Cost Per Acquisition)**: `cost / conversions`
- **ROAS (Return On Ad Spend)**: `(conversion_value) / cost`

Note: ROAS calculation assumes a default conversion value. Update this in your business logic as needed.
