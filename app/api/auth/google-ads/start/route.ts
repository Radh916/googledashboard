import { NextResponse } from 'next/server'
import { getOAuth2Client, generateAuthUrl } from '@/lib/google-ads-oauth'

export async function GET() {
  try {
    console.log('[OAuth Start] Initiating Google Ads OAuth flow')
    
    const oauth2Client = getOAuth2Client()
    const authUrl = generateAuthUrl(oauth2Client)
    
    console.log('[OAuth Start] Generated auth URL successfully')
    
    return NextResponse.json({ 
      url: authUrl,
      success: true 
    })
  } catch (error) {
    console.error('[OAuth Start] Error:', error)
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred'
    
    return NextResponse.json(
      { 
        error: 'Failed to initiate OAuth flow',
        message: errorMessage,
        success: false
      },
      { status: 500 }
    )
  }
}
