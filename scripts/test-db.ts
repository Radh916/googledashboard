import { metricSnapshotService } from '../lib/services/metric-snapshot.service'
import { prisma } from '../lib/prisma'

async function testBasicOperations() {
  console.log('Testing basic database operations...\n')

  try {
    // Test 1: Create a snapshot
    console.log('Test 1: Creating a metric snapshot...')
    const snapshot = await metricSnapshotService.createSnapshot({
      date: new Date(),
      clicks: 150,
      impressions: 2000,
      costMicros: BigInt(75000000), // $75
      conversions: 8,
    })
    console.log('✓ Created snapshot:', {
      id: snapshot.id,
      clicks: snapshot.clicks,
      impressions: snapshot.impressions,
      ctr: snapshot.ctr,
      cpa: snapshot.cpa,
      roas: snapshot.roas,
    })
    console.log()

    // Test 2: Read the snapshot
    console.log('Test 2: Reading the snapshot...')
    const retrieved = await metricSnapshotService.getSnapshot(snapshot.id)
    console.log('✓ Retrieved snapshot:', {
      id: retrieved?.id,
      clicks: retrieved?.clicks,
      date: retrieved?.date,
    })
    console.log()

    // Test 3: Get snapshots with date range filter
    console.log('Test 3: Getting snapshots by date range...')
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - 7)
    const endDate = new Date()
    const snapshots = await metricSnapshotService.getSnapshotsByDateRange(
      startDate,
      endDate
    )
    console.log(`✓ Found ${snapshots.length} snapshots in the last 7 days`)
    console.log()

    // Test 4: Aggregate metrics
    console.log('Test 4: Aggregating metrics...')
    const aggregated = await metricSnapshotService.aggregateMetrics({
      startDate,
      endDate,
    })
    console.log('✓ Aggregated metrics:', {
      totalClicks: aggregated.totalClicks,
      totalImpressions: aggregated.totalImpressions,
      totalCostInCurrency: aggregated.totalCostInCurrency,
      totalConversions: aggregated.totalConversions,
      averageCtr: aggregated.averageCtr.toFixed(2) + '%',
      averageCpa: '$' + aggregated.averageCpa.toFixed(2),
      averageRoas: aggregated.averageRoas.toFixed(2),
    })
    console.log()

    // Test 5: Create multiple snapshots at once
    console.log('Test 5: Creating multiple snapshots...')
    const batchDate = new Date()
    batchDate.setDate(batchDate.getDate() - 10)
    batchDate.setHours(0, 0, 0, 0)
    
    const result = await metricSnapshotService.createSnapshots([
      {
        date: batchDate,
        clicks: 200,
        impressions: 3000,
        costMicros: BigInt(100000000), // $100
        conversions: 10,
      },
      {
        date: new Date(batchDate.getTime() + 86400000), // Next day
        clicks: 180,
        impressions: 2800,
        costMicros: BigInt(90000000), // $90
        conversions: 9,
      },
    ])
    console.log(`✓ Created ${result.count} snapshots`)
    
    // Get one of the created snapshots
    const batchSnapshots = await metricSnapshotService.getSnapshotsByDateRange(
      batchDate,
      new Date(batchDate.getTime() + 86400000)
    )
    const upserted = batchSnapshots[0]
    console.log('✓ Upserted snapshot:', {
      id: upserted.id,
      clicks: upserted.clicks,
      impressions: upserted.impressions,
    })
    console.log()

    // Test 6: Delete the test snapshot
    console.log('Test 6: Deleting the test snapshot...')
    await metricSnapshotService.deleteSnapshot(snapshot.id)
    console.log('✓ Deleted snapshot')
    console.log()

    console.log('✅ All tests passed!')
  } catch (error) {
    console.error('❌ Test failed:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

testBasicOperations()
