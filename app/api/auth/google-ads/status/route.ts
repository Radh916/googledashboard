import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const token = await prisma.googleAdsToken.findFirst()
    
    if (!token) {
      return NextResponse.json({ 
        connected: false,
        message: 'No Google Ads account connected' 
      })
    }

    const isExpired = token.expiryDate 
      ? Number(token.expiryDate) < Date.now() 
      : false

    return NextResponse.json({
      connected: true,
      isExpired,
      createdAt: token.createdAt,
      updatedAt: token.updatedAt,
    })
  } catch (error) {
    console.error('[Token Status] Error:', error)
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    
    return NextResponse.json(
      { 
        error: 'Failed to check token status',
        message: errorMessage 
      },
      { status: 500 }
    )
  }
}
