import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { logger } from '@/lib/logger';

export async function GET() {
  try {
    const token = await prisma.googleAdsToken.findFirst({
      orderBy: { createdAt: 'desc' },
    });

    if (!token) {
      return NextResponse.json({ connected: false });
    }

    const now = Date.now();
    const isExpired = token.expiryDate && Number(token.expiryDate) < now;

    return NextResponse.json({
      connected: true,
      hasRefreshToken: !!token.refreshToken,
      isExpired,
      createdAt: token.createdAt,
      expiryDate: token.expiryDate ? Number(token.expiryDate) : null,
    });
  } catch (error) {
    logger.error('Error checking token status', { error });
    return NextResponse.json(
      { error: 'Failed to check token status' },
      { status: 500 }
    );
  }
}
