import { NextRequest, NextResponse } from 'next/server';
import { getOAuth2Client, getAuthUrl } from '@/lib/google-oauth';
import { logger } from '@/lib/logger';

export async function GET(request: NextRequest) {
  try {
    logger.info('Initiating Google Ads OAuth flow');

    const oauth2Client = getOAuth2Client();
    const authUrl = getAuthUrl(oauth2Client);

    logger.info('Generated auth URL', { url: authUrl });

    return NextResponse.redirect(authUrl);
  } catch (error) {
    logger.error('Error in /start endpoint', { error });

    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    
    return NextResponse.json(
      { 
        error: 'Failed to initiate OAuth flow',
        details: errorMessage 
      },
      { status: 500 }
    );
  }
}
