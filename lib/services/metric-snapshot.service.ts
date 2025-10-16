import { MetricSnapshot } from '@prisma/client'
import {
  MetricSnapshotRepository,
  MetricSnapshotFilters,
  CreateMetricSnapshotInput,
  metricSnapshotRepository,
} from '../repositories/metric-snapshot.repository'

export interface MetricSnapshotWithCalculations extends MetricSnapshot {
  costInCurrency: number
}

export interface AggregatedMetrics {
  totalClicks: number
  totalImpressions: number
  totalCostMicros: bigint
  totalConversions: number
  averageCtr: number
  averageCpa: number
  averageRoas: number
  totalCostInCurrency: number
}

export class MetricSnapshotService {
  constructor(private repository: MetricSnapshotRepository = metricSnapshotRepository) {}

  async getSnapshot(id: string): Promise<MetricSnapshot | null> {
    return this.repository.findById(id)
  }

  async getSnapshots(filters?: MetricSnapshotFilters): Promise<MetricSnapshot[]> {
    return this.repository.findAll(filters)
  }

  async getSnapshotsByDateRange(
    startDate: Date,
    endDate: Date,
    campaignId?: string,
    adGroupId?: string
  ): Promise<MetricSnapshot[]> {
    return this.repository.findByDateRange(startDate, endDate, campaignId, adGroupId)
  }

  async getCampaignSnapshots(campaignId: string, limit?: number): Promise<MetricSnapshot[]> {
    return this.repository.findByCampaign(campaignId, limit)
  }

  async getAdGroupSnapshots(adGroupId: string, limit?: number): Promise<MetricSnapshot[]> {
    return this.repository.findByAdGroup(adGroupId, limit)
  }

  async getLatestSnapshot(
    campaignId?: string,
    adGroupId?: string
  ): Promise<MetricSnapshot | null> {
    return this.repository.getLatestSnapshot(campaignId, adGroupId)
  }

  async createSnapshot(data: CreateMetricSnapshotInput): Promise<MetricSnapshot> {
    const calculatedData = this.calculateMetrics(data)
    return this.repository.create(calculatedData)
  }

  async createSnapshots(data: CreateMetricSnapshotInput[]): Promise<{ count: number }> {
    const calculatedData = data.map(snapshot => this.calculateMetrics(snapshot))
    const result = await this.repository.createMany(calculatedData)
    return { count: result.count }
  }

  async upsertSnapshot(
    date: Date,
    campaignId: string | null,
    adGroupId: string | null,
    data: CreateMetricSnapshotInput
  ): Promise<MetricSnapshot> {
    const calculatedData = this.calculateMetrics(data)
    return this.repository.upsert(
      { date, campaignId, adGroupId },
      calculatedData
    )
  }

  async deleteSnapshot(id: string): Promise<MetricSnapshot> {
    return this.repository.delete(id)
  }

  async deleteSnapshots(filters?: MetricSnapshotFilters): Promise<{ count: number }> {
    const result = await this.repository.deleteMany(filters)
    return { count: result.count }
  }

  async aggregateMetrics(filters?: MetricSnapshotFilters): Promise<AggregatedMetrics> {
    const snapshots = await this.repository.findAll(filters)

    if (snapshots.length === 0) {
      return {
        totalClicks: 0,
        totalImpressions: 0,
        totalCostMicros: BigInt(0),
        totalConversions: 0,
        averageCtr: 0,
        averageCpa: 0,
        averageRoas: 0,
        totalCostInCurrency: 0,
      }
    }

    const totalClicks = snapshots.reduce((sum, s) => sum + s.clicks, 0)
    const totalImpressions = snapshots.reduce((sum, s) => sum + s.impressions, 0)
    const totalCostMicros = snapshots.reduce((sum, s) => sum + s.costMicros, BigInt(0))
    const totalConversions = snapshots.reduce((sum, s) => sum + s.conversions, 0)

    const totalCostInCurrency = Number(totalCostMicros) / 1000000

    const averageCtr = totalImpressions > 0 ? (totalClicks / totalImpressions) * 100 : 0
    const averageCpa = totalConversions > 0 ? totalCostInCurrency / totalConversions : 0
    const averageRoas = totalCostInCurrency > 0 ? totalConversions * 50 / totalCostInCurrency : 0 // Assuming $50 per conversion

    return {
      totalClicks,
      totalImpressions,
      totalCostMicros,
      totalConversions,
      averageCtr,
      averageCpa,
      averageRoas,
      totalCostInCurrency,
    }
  }

  async getSnapshotsWithCalculations(
    filters?: MetricSnapshotFilters
  ): Promise<MetricSnapshotWithCalculations[]> {
    const snapshots = await this.repository.findAll(filters)
    return snapshots.map(snapshot => ({
      ...snapshot,
      costInCurrency: Number(snapshot.costMicros) / 1000000,
    }))
  }

  private calculateMetrics(data: CreateMetricSnapshotInput): CreateMetricSnapshotInput {
    const ctr = data.impressions > 0 ? (data.clicks / data.impressions) * 100 : 0
    const costInCurrency = Number(data.costMicros) / 1000000
    const cpa = data.conversions > 0 ? costInCurrency / data.conversions : 0
    const roas = costInCurrency > 0 ? (data.conversions * 50) / costInCurrency : 0 // Assuming $50 per conversion

    return {
      ...data,
      ctr: data.ctr ?? ctr,
      cpa: data.cpa ?? cpa,
      roas: data.roas ?? roas,
    }
  }
}

export const metricSnapshotService = new MetricSnapshotService()
