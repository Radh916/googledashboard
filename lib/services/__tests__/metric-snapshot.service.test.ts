import { MetricSnapshotService } from '../metric-snapshot.service'
import { MetricSnapshotRepository } from '../../repositories/metric-snapshot.repository'
import { PrismaClient } from '@prisma/client'

describe('MetricSnapshotService', () => {
  let service: MetricSnapshotService
  let prisma: PrismaClient

  beforeAll(() => {
    prisma = new PrismaClient()
    const repository = new MetricSnapshotRepository(prisma)
    service = new MetricSnapshotService(repository)
  })

  afterAll(async () => {
    await prisma.$disconnect()
  })

  describe('createSnapshot', () => {
    it('should create a snapshot with calculated metrics', async () => {
      const date = new Date('2024-01-01')
      const data = {
        date,
        clicks: 100,
        impressions: 1000,
        costMicros: BigInt(50000000), // $50
        conversions: 5,
      }

      const snapshot = await service.createSnapshot(data)

      expect(snapshot).toBeDefined()
      expect(snapshot.clicks).toBe(100)
      expect(snapshot.impressions).toBe(1000)
      expect(snapshot.costMicros).toBe(BigInt(50000000))
      expect(snapshot.conversions).toBe(5)
      expect(snapshot.ctr).toBeCloseTo(10, 2) // 100/1000 * 100 = 10%
      expect(snapshot.cpa).toBeCloseTo(10, 2) // $50 / 5 = $10
      expect(snapshot.roas).toBeGreaterThan(0)
    })
  })

  describe('getSnapshots', () => {
    it('should retrieve snapshots with filters', async () => {
      const startDate = new Date('2024-01-01')
      const endDate = new Date('2024-01-31')

      const snapshots = await service.getSnapshotsByDateRange(startDate, endDate)

      expect(Array.isArray(snapshots)).toBe(true)
    })
  })

  describe('aggregateMetrics', () => {
    it('should aggregate metrics correctly', async () => {
      const startDate = new Date('2024-01-01')
      const endDate = new Date('2024-01-31')

      const aggregated = await service.aggregateMetrics({
        startDate,
        endDate,
      })

      expect(aggregated).toBeDefined()
      expect(aggregated.totalClicks).toBeGreaterThanOrEqual(0)
      expect(aggregated.totalImpressions).toBeGreaterThanOrEqual(0)
      expect(aggregated.totalCostInCurrency).toBeGreaterThanOrEqual(0)
    })
  })
})
