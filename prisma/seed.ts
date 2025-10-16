import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Starting seed...')

  // Create a test user
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      name: 'Test User',
    },
  })

  console.log('Created user:', user)

  // Create a test OAuth token
  const oauthToken = await prisma.oAuthToken.upsert({
    where: { id: 'test-oauth-token-1' },
    update: {},
    create: {
      id: 'test-oauth-token-1',
      userId: user.id,
      accessToken: 'test-access-token',
      refreshToken: 'test-refresh-token',
      expiryDate: new Date(Date.now() + 3600000), // 1 hour from now
      scope: 'https://www.googleapis.com/auth/adwords',
      tokenType: 'Bearer',
    },
  })

  console.log('Created OAuth token:', oauthToken)

  // Create a test customer
  const customer = await prisma.customer.upsert({
    where: { 
      userId_customerId: {
        userId: user.id,
        customerId: '1234567890'
      }
    },
    update: {},
    create: {
      userId: user.id,
      customerId: '1234567890',
      descriptiveName: 'Test Customer Account',
      currencyCode: 'USD',
      timeZone: 'America/New_York',
      managerCustomer: false,
      testAccount: true,
    },
  })

  console.log('Created customer:', customer)

  // Create a test campaign
  const campaign = await prisma.campaign.upsert({
    where: {
      customerId_campaignId: {
        customerId: customer.id,
        campaignId: '9876543210'
      }
    },
    update: {},
    create: {
      customerId: customer.id,
      campaignId: '9876543210',
      name: 'Test Campaign',
      status: 'ENABLED',
      advertisingChannelType: 'SEARCH',
      biddingStrategy: 'TARGET_CPA',
      budget: 100.0,
    },
  })

  console.log('Created campaign:', campaign)

  // Create a test ad group
  const adGroup = await prisma.adGroup.upsert({
    where: {
      campaignId_adGroupId: {
        campaignId: campaign.id,
        adGroupId: '1111222233'
      }
    },
    update: {},
    create: {
      campaignId: campaign.id,
      adGroupId: '1111222233',
      name: 'Test Ad Group',
      status: 'ENABLED',
      type: 'SEARCH_STANDARD',
    },
  })

  console.log('Created ad group:', adGroup)

  // Create test metric snapshots for the last 7 days
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  for (let i = 0; i < 7; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    const clicks = Math.floor(Math.random() * 100) + 50
    const impressions = Math.floor(Math.random() * 1000) + 500
    const costMicros = BigInt(Math.floor(Math.random() * 50000000) + 10000000) // $10-$60
    const conversions = Math.random() * 10 + 1
    const ctr = (clicks / impressions) * 100
    const cpa = Number(costMicros) / 1000000 / conversions
    const roas = (conversions * 50) / (Number(costMicros) / 1000000) // Assuming $50 per conversion value

    // Campaign-level snapshot - create directly instead of upsert
    await prisma.metricSnapshot.create({
      data: {
        date,
        campaignId: campaign.id,
        adGroupId: null,
        clicks,
        impressions,
        costMicros,
        conversions,
        ctr,
        cpa,
        roas,
      },
    })

    // Ad group-level snapshot
    await prisma.metricSnapshot.create({
      data: {
        date,
        campaignId: campaign.id,
        adGroupId: adGroup.id,
        clicks: Math.floor(clicks * 0.7),
        impressions: Math.floor(impressions * 0.7),
        costMicros: BigInt(Math.floor(Number(costMicros) * 0.7)),
        conversions: conversions * 0.7,
        ctr: ctr * 0.95,
        cpa: cpa * 1.05,
        roas: roas * 0.95,
      },
    })
  }

  console.log('Created metric snapshots for the last 7 days')
  console.log('Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('Error during seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
