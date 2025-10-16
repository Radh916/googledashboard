import { PrismaClient, MetricSnapshot, Prisma } from '@prisma/client'
import { prisma } from '../prisma'

export interface MetricSnapshotFilters {
  startDate?: Date
  endDate?: Date
  campaignId?: string
  adGroupId?: string
}

export interface CreateMetricSnapshotInput {
  date: Date
  campaignId?: string
  adGroupId?: string
  clicks: number
  impressions: number
  costMicros: bigint
  conversions: number
  ctr?: number
  cpa?: number
  roas?: number
}

export interface UpdateMetricSnapshotInput {
  clicks?: number
  impressions?: number
  costMicros?: bigint
  conversions?: number
  ctr?: number
  cpa?: number
  roas?: number
}

export class MetricSnapshotRepository {
  constructor(private db: PrismaClient = prisma) {}

  async findById(id: string): Promise<MetricSnapshot | null> {
    return this.db.metricSnapshot.findUnique({
      where: { id },
      include: {
        campaign: true,
        adGroup: true,
      },
    })
  }

  async findAll(filters?: MetricSnapshotFilters): Promise<MetricSnapshot[]> {
    const where: Prisma.MetricSnapshotWhereInput = {}

    if (filters?.startDate || filters?.endDate) {
      where.date = {}
      if (filters.startDate) {
        where.date.gte = filters.startDate
      }
      if (filters.endDate) {
        where.date.lte = filters.endDate
      }
    }

    if (filters?.campaignId) {
      where.campaignId = filters.campaignId
    }

    if (filters?.adGroupId) {
      where.adGroupId = filters.adGroupId
    }

    return this.db.metricSnapshot.findMany({
      where,
      include: {
        campaign: true,
        adGroup: true,
      },
      orderBy: {
        date: 'desc',
      },
    })
  }

  async findByDateRange(
    startDate: Date,
    endDate: Date,
    campaignId?: string,
    adGroupId?: string
  ): Promise<MetricSnapshot[]> {
    return this.findAll({
      startDate,
      endDate,
      campaignId,
      adGroupId,
    })
  }

  async findByCampaign(campaignId: string, limit?: number): Promise<MetricSnapshot[]> {
    return this.db.metricSnapshot.findMany({
      where: { campaignId },
      include: {
        campaign: true,
        adGroup: true,
      },
      orderBy: {
        date: 'desc',
      },
      take: limit,
    })
  }

  async findByAdGroup(adGroupId: string, limit?: number): Promise<MetricSnapshot[]> {
    return this.db.metricSnapshot.findMany({
      where: { adGroupId },
      include: {
        campaign: true,
        adGroup: true,
      },
      orderBy: {
        date: 'desc',
      },
      take: limit,
    })
  }

  async create(data: CreateMetricSnapshotInput): Promise<MetricSnapshot> {
    return this.db.metricSnapshot.create({
      data: {
        date: data.date,
        campaignId: data.campaignId,
        adGroupId: data.adGroupId,
        clicks: data.clicks,
        impressions: data.impressions,
        costMicros: data.costMicros,
        conversions: data.conversions,
        ctr: data.ctr,
        cpa: data.cpa,
        roas: data.roas,
      },
      include: {
        campaign: true,
        adGroup: true,
      },
    })
  }

  async createMany(data: CreateMetricSnapshotInput[]): Promise<Prisma.BatchPayload> {
    return this.db.metricSnapshot.createMany({
      data: data.map(snapshot => ({
        date: snapshot.date,
        campaignId: snapshot.campaignId,
        adGroupId: snapshot.adGroupId,
        clicks: snapshot.clicks,
        impressions: snapshot.impressions,
        costMicros: snapshot.costMicros,
        conversions: snapshot.conversions,
        ctr: snapshot.ctr,
        cpa: snapshot.cpa,
        roas: snapshot.roas,
      })),
    })
  }

  async update(id: string, data: UpdateMetricSnapshotInput): Promise<MetricSnapshot> {
    return this.db.metricSnapshot.update({
      where: { id },
      data,
      include: {
        campaign: true,
        adGroup: true,
      },
    })
  }

  async upsert(
    uniqueKey: { date: Date; campaignId?: string | null; adGroupId?: string | null },
    data: CreateMetricSnapshotInput
  ): Promise<MetricSnapshot> {
    // Try to find existing snapshot
    const existing = await this.db.metricSnapshot.findFirst({
      where: {
        date: uniqueKey.date,
        campaignId: uniqueKey.campaignId || null,
        adGroupId: uniqueKey.adGroupId || null,
      },
    })

    if (existing) {
      // Update existing
      return this.db.metricSnapshot.update({
        where: { id: existing.id },
        data: {
          clicks: data.clicks,
          impressions: data.impressions,
          costMicros: data.costMicros,
          conversions: data.conversions,
          ctr: data.ctr,
          cpa: data.cpa,
          roas: data.roas,
        },
        include: {
          campaign: true,
          adGroup: true,
        },
      })
    } else {
      // Create new
      return this.db.metricSnapshot.create({
        data: {
          date: data.date,
          campaignId: data.campaignId,
          adGroupId: data.adGroupId,
          clicks: data.clicks,
          impressions: data.impressions,
          costMicros: data.costMicros,
          conversions: data.conversions,
          ctr: data.ctr,
          cpa: data.cpa,
          roas: data.roas,
        },
        include: {
          campaign: true,
          adGroup: true,
        },
      })
    }
  }

  async delete(id: string): Promise<MetricSnapshot> {
    return this.db.metricSnapshot.delete({
      where: { id },
    })
  }

  async deleteMany(filters?: MetricSnapshotFilters): Promise<Prisma.BatchPayload> {
    const where: Prisma.MetricSnapshotWhereInput = {}

    if (filters?.startDate || filters?.endDate) {
      where.date = {}
      if (filters.startDate) {
        where.date.gte = filters.startDate
      }
      if (filters.endDate) {
        where.date.lte = filters.endDate
      }
    }

    if (filters?.campaignId) {
      where.campaignId = filters.campaignId
    }

    if (filters?.adGroupId) {
      where.adGroupId = filters.adGroupId
    }

    return this.db.metricSnapshot.deleteMany({ where })
  }

  async getLatestSnapshot(
    campaignId?: string,
    adGroupId?: string
  ): Promise<MetricSnapshot | null> {
    const where: Prisma.MetricSnapshotWhereInput = {}

    if (campaignId) {
      where.campaignId = campaignId
    }

    if (adGroupId) {
      where.adGroupId = adGroupId
    }

    return this.db.metricSnapshot.findFirst({
      where,
      orderBy: {
        date: 'desc',
      },
      include: {
        campaign: true,
        adGroup: true,
      },
    })
  }
}

export const metricSnapshotRepository = new MetricSnapshotRepository()
