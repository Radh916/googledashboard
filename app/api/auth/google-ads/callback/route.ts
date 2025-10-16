import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  const error = searchParams.get('error');

  if (error) {
    return NextResponse.json(
      { error: 'Authentication failed', details: error },
      { status: 400 }
    );
  }

  if (!code) {
    return NextResponse.json(
      { error: 'Missing authorization code' },
      { status: 400 }
    );
  }

  // TODO: Exchange authorization code for access token
  // TODO: Store tokens securely
  // TODO: Redirect to dashboard

  return NextResponse.json(
    {
      message: 'Authentication callback received',
      code: code.substring(0, 10) + '...',
    },
    { status: 200 }
  );
}
