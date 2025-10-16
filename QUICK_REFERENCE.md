# Quick Reference Guide - Database & Prisma

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env.example .env

# 3. Run migration
npm run db:migrate

# 4. Seed database (optional)
npm run db:seed

# 5. Test database operations
npx tsx scripts/test-db.ts
```

## Common Commands

```bash
# Generate Prisma Client (after schema changes)
npm run db:generate

# Create a new migration
npm run db:migrate

# Push schema without migration (dev only)
npm run db:push

# Open Prisma Studio (Database GUI)
npm run db:studio

# Seed the database
npm run db:seed
```

## Usage Examples

### Import Services

```typescript
import { metricSnapshotService } from '@/lib/services'
// or
import { metricSnapshotRepository } from '@/lib/repositories'
```

### Create a Metric Snapshot

```typescript
const snapshot = await metricSnapshotService.createSnapshot({
  date: new Date('2024-01-15'),
  campaignId: 'campaign-id-123',
  adGroupId: 'adgroup-id-456',
  clicks: 150,
  impressions: 2000,
  costMicros: BigInt(75000000), // $75.00
  conversions: 8,
  // ctr, cpa, roas are calculated automatically
})
```

### Get Snapshots by Date Range

```typescript
const snapshots = await metricSnapshotService.getSnapshotsByDateRange(
  new Date('2024-01-01'),
  new Date('2024-01-31'),
  'campaign-id-123' // optional: filter by campaign
)
```

### Aggregate Metrics

```typescript
const aggregated = await metricSnapshotService.aggregateMetrics({
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-01-31'),
  campaignId: 'campaign-id-123', // optional
})

console.log(aggregated)
// {
//   totalClicks: 1500,
//   totalImpressions: 20000,
//   totalCostMicros: 750000000n,
//   totalConversions: 100,
//   averageCtr: 7.5,
//   averageCpa: 7.5,
//   averageRoas: 6.67,
//   totalCostInCurrency: 750.00
// }
```

### Batch Create Snapshots

```typescript
const result = await metricSnapshotService.createSnapshots([
  {
    date: new Date('2024-01-01'),
    clicks: 100,
    impressions: 1000,
    costMicros: BigInt(50000000),
    conversions: 5,
  },
  {
    date: new Date('2024-01-02'),
    clicks: 120,
    impressions: 1200,
    costMicros: BigInt(60000000),
    conversions: 6,
  },
])

console.log(`Created ${result.count} snapshots`)
```

### Get Campaign Snapshots

```typescript
const campaignSnapshots = await metricSnapshotService.getCampaignSnapshots(
  'campaign-id-123',
  7 // limit to last 7 snapshots
)
```

### Get Latest Snapshot

```typescript
const latest = await metricSnapshotService.getLatestSnapshot(
  'campaign-id-123', // optional: campaign filter
  'adgroup-id-456'   // optional: ad group filter
)
```

## API Endpoints

### GET /api/metrics

Get metric snapshots with filtering:

```bash
# Get last 7 days
curl http://localhost:3000/api/metrics

# Get specific date range
curl "http://localhost:3000/api/metrics?startDate=2024-01-01&endDate=2024-01-31"

# Filter by campaign
curl "http://localhost:3000/api/metrics?campaignId=campaign-123"

# Filter by campaign and ad group
curl "http://localhost:3000/api/metrics?campaignId=campaign-123&adGroupId=adgroup-456"
```

Response:
```json
{
  "snapshots": [...],
  "aggregated": {
    "totalClicks": 1500,
    "totalImpressions": 20000,
    "totalCostInCurrency": 750.00,
    "totalConversions": 100,
    "averageCtr": 7.5,
    "averageCpa": 7.5,
    "averageRoas": 6.67
  },
  "filters": {
    "startDate": "2024-01-01T00:00:00.000Z",
    "endDate": "2024-01-31T23:59:59.999Z",
    "campaignId": "campaign-123",
    "adGroupId": null
  }
}
```

### POST /api/metrics

Create a new metric snapshot:

```bash
curl -X POST http://localhost:3000/api/metrics \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2024-01-15",
    "campaignId": "campaign-123",
    "clicks": 150,
    "impressions": 2000,
    "costMicros": "75000000",
    "conversions": 8
  }'
```

## Cost Conversion

Google Ads uses micros for costs (1,000,000 micros = 1 currency unit):

```typescript
// Convert dollars to micros
const costInDollars = 75.50
const costMicros = BigInt(Math.round(costInDollars * 1000000))

// Convert micros to dollars
const costMicros = BigInt(75500000)
const costInDollars = Number(costMicros) / 1000000
```

## Database Models

### User
- id: String (cuid)
- email: String (unique)
- name: String?

### OAuthToken
- id: String (cuid)
- userId: String (FK)
- accessToken: String
- refreshToken: String?
- expiryDate: DateTime?

### Customer
- id: String (cuid)
- userId: String (FK)
- customerId: String (Google Ads ID)
- descriptiveName: String?
- currencyCode: String?

### Campaign
- id: String (cuid)
- customerId: String (FK)
- campaignId: String (Google Ads ID)
- name: String
- status: String?

### AdGroup
- id: String (cuid)
- campaignId: String (FK)
- adGroupId: String (Google Ads ID)
- name: String
- status: String?

### MetricSnapshot
- id: String (cuid)
- date: DateTime
- campaignId: String? (FK)
- adGroupId: String? (FK)
- clicks: Int
- impressions: Int
- costMicros: BigInt
- conversions: Float
- ctr: Float? (calculated)
- cpa: Float? (calculated)
- roas: Float? (calculated)

## Troubleshooting

### Prisma Client Out of Sync
```bash
npm run db:generate
```

### Migration Issues
```bash
# Reset database (CAUTION: deletes all data)
rm prisma/dev.db
npm run db:migrate
```

### Type Errors
```bash
# Regenerate Prisma Client
npm run db:generate

# Check TypeScript
npx tsc --noEmit
```

### Database Locked
```bash
# Close any open Prisma Studio instances
# Kill any running processes accessing the database
```

## Production Setup

Update `.env`:
```env
DATABASE_URL="postgresql://user:password@host:5432/dbname?schema=public"
```

Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

Run migrations:
```bash
npm run db:migrate
```

## Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Google Ads API](https://developers.google.com/google-ads/api)
