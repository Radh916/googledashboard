import { NextRequest, NextResponse } from 'next/server'
import { getOAuth2Client } from '@/lib/google-ads-oauth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const code = searchParams.get('code')
    const error = searchParams.get('error')

    if (error) {
      console.error('[OAuth Callback] OAuth error:', error)
      return NextResponse.redirect(
        new URL(`/?error=${encodeURIComponent(error)}`, request.url)
      )
    }

    if (!code) {
      console.error('[OAuth Callback] No authorization code provided')
      return NextResponse.redirect(
        new URL('/?error=no_code', request.url)
      )
    }

    console.log('[OAuth Callback] Exchanging code for tokens')
    
    const oauth2Client = getOAuth2Client()
    const { tokens } = await oauth2Client.getToken(code)
    
    if (!tokens.access_token) {
      throw new Error('No access token received')
    }

    console.log('[OAuth Callback] Tokens received successfully')

    // For now, we'll use a default user ID. In a real app, this would come from session/auth
    const defaultUserId = 'default-user'
    
    // Ensure the default user exists
    await prisma.user.upsert({
      where: { email: 'default@example.com' },
      update: {},
      create: {
        id: defaultUserId,
        email: 'default@example.com',
        name: 'Default User',
      },
    })

    const tokenData = {
      userId: defaultUserId,
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token || null,
      expiryDate: tokens.expiry_date ? new Date(tokens.expiry_date) : null,
      scope: tokens.scope || null,
      tokenType: tokens.token_type || null,
    }

    const existingToken = await prisma.oAuthToken.findFirst({
      where: { userId: defaultUserId }
    })

    if (existingToken) {
      console.log('[OAuth Callback] Updating existing token')
      await prisma.oAuthToken.update({
        where: { id: existingToken.id },
        data: tokenData,
      })
    } else {
      console.log('[OAuth Callback] Creating new token')
      await prisma.oAuthToken.create({
        data: tokenData,
      })
    }

    console.log('[OAuth Callback] Token saved successfully')

    return NextResponse.redirect(
      new URL('/?success=true', request.url)
    )
  } catch (error) {
    console.error('[OAuth Callback] Error:', error)
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    
    return NextResponse.redirect(
      new URL(`/?error=${encodeURIComponent(errorMessage)}`, request.url)
    )
  }
}
