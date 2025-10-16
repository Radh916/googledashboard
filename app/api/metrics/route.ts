import { NextRequest, NextResponse } from 'next/server'
import { metricSnapshotService } from '@/lib/services'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const campaignId = searchParams.get('campaignId')
    const adGroupId = searchParams.get('adGroupId')

    // If no filters provided, get last 7 days
    const end = endDate ? new Date(endDate) : new Date()
    const start = startDate ? new Date(startDate) : new Date(end.getTime() - 7 * 24 * 60 * 60 * 1000)

    const snapshots = await metricSnapshotService.getSnapshotsByDateRange(
      start,
      end,
      campaignId || undefined,
      adGroupId || undefined
    )

    const aggregated = await metricSnapshotService.aggregateMetrics({
      startDate: start,
      endDate: end,
      campaignId: campaignId || undefined,
      adGroupId: adGroupId || undefined,
    })

    return NextResponse.json({
      snapshots,
      aggregated,
      filters: {
        startDate: start,
        endDate: end,
        campaignId: campaignId || null,
        adGroupId: adGroupId || null,
      },
    })
  } catch (error) {
    console.error('Error fetching metrics:', error)
    return NextResponse.json(
      { error: 'Failed to fetch metrics' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    if (!body.date || !body.clicks || !body.impressions || !body.costMicros || !body.conversions) {
      return NextResponse.json(
        { error: 'Missing required fields: date, clicks, impressions, costMicros, conversions' },
        { status: 400 }
      )
    }

    // Convert costMicros to BigInt if it's a number
    const data = {
      ...body,
      date: new Date(body.date),
      costMicros: typeof body.costMicros === 'string' ? BigInt(body.costMicros) : BigInt(body.costMicros),
    }

    const snapshot = await metricSnapshotService.createSnapshot(data)

    return NextResponse.json(snapshot, { status: 201 })
  } catch (error) {
    console.error('Error creating metric snapshot:', error)
    return NextResponse.json(
      { error: 'Failed to create metric snapshot' },
      { status: 500 }
    )
  }
}
