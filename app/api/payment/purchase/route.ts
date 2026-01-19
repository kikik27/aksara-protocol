import { NextRequest, NextResponse } from 'next/server';

// X402 payment purchase is handled by client-side SDK
// This endpoint is deprecated - users should use @x402/client on frontend

export async function POST(request: NextRequest) {
    return NextResponse.json(
        {
            error: 'This endpoint is deprecated. Use @x402/client SDK on frontend for Web3 payments.',
            documentation: 'https://x402.gitbook.io/x402/getting-started/quickstart-for-buyers'
        },
        { status: 410 }
    );
}
