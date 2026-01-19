import { NextRequest, NextResponse } from 'next/server';

// X402 payment webhook is handled by X402 middleware automatically
// This endpoint is deprecated - X402 v2 handles payment verification internally

export async function POST(request: NextRequest) {
    return NextResponse.json(
        { error: 'This endpoint is deprecated. X402 v2 handles payments automatically via middleware.' },
        { status: 410 }
    );
}
