import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';
import { getViralHooks } from '@/lib/services/apify';

// GET - Retrieve viral hooks based on context
export async function GET(request: NextRequest) {
    try {
        const auth = await authenticateRequest(request);

        if (!auth.authenticated) {
            return NextResponse.json({ error: auth.error }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const platform = searchParams.get('platform') || 'TWITTER';
        const keywords = searchParams.get('keywords')?.split(',') || [];
        const limit = parseInt(searchParams.get('limit') || '5');

        const hooks = await getViralHooks({
            platform,
            keywords,
            limit,
        });

        return NextResponse.json({
            success: true,
            hooks,
            count: hooks.length,
        });
    } catch (error: any) {
        console.error('Get hooks error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch viral hooks' },
            { status: 500 }
        );
    }
}
