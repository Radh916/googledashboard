import { NextRequest, NextResponse } from 'next/server';
import { getOAuth2Client } from '@/lib/google-oauth';
import { prisma } from '@/lib/prisma';
import { logger } from '@/lib/logger';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const code = searchParams.get('code');
    const error = searchParams.get('error');

    if (error) {
      logger.error('OAuth error received', { error });
      return NextResponse.redirect(
        new URL(`/?error=${encodeURIComponent(error)}`, request.url)
      );
    }

    if (!code) {
      logger.error('No authorization code received');
      return NextResponse.redirect(
        new URL('/?error=no_code', request.url)
      );
    }

    logger.info('Received authorization code, exchanging for tokens');

    const oauth2Client = getOAuth2Client();
    const { tokens } = await oauth2Client.getToken(code);

    logger.info('Successfully retrieved tokens', {
      hasAccessToken: !!tokens.access_token,
      hasRefreshToken: !!tokens.refresh_token,
      expiryDate: tokens.expiry_date,
    });

    await prisma.googleAdsToken.deleteMany({});

    const savedToken = await prisma.googleAdsToken.create({
      data: {
        accessToken: tokens.access_token!,
        refreshToken: tokens.refresh_token || null,
        expiryDate: tokens.expiry_date ? BigInt(tokens.expiry_date) : null,
        scope: tokens.scope || null,
        tokenType: tokens.token_type || null,
      },
    });

    logger.info('Tokens saved to database', { tokenId: savedToken.id });

    return NextResponse.redirect(
      new URL('/?success=true', request.url)
    );
  } catch (error) {
    logger.error('Error in /callback endpoint', { error });

    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';

    return NextResponse.redirect(
      new URL(`/?error=${encodeURIComponent(errorMessage)}`, request.url)
    );
  }
}
