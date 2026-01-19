import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { authenticateRequest } from '@/lib/auth';
import { scrapeViralContentSchema } from '@/lib/validators';
import { scrapeTwitterContent } from '@/lib/services/apify';

// POST - Trigger viral content scraping
export async function POST(request: NextRequest) {
    try {
        const auth = await authenticateRequest(request);

        if (!auth.authenticated) {
            return NextResponse.json({ error: auth.error }, { status: 401 });
        }

        const body = await request.json();
        const data = scrapeViralContentSchema.parse(body);

        // Currently only Twitter is implemented via Apify
        if (data.platform === 'TWITTER') {
            const scrapedContent = await scrapeTwitterContent({
                keywords: data.keywords,
                limit: data.limit,
            });

            return NextResponse.json({
                success: true,
                message: `Scraped ${scrapedContent.length} viral tweets`,
                count: scrapedContent.length,
            });
        }

        // For other platforms, return not implemented
        return NextResponse.json(
            { error: `Scraping for ${data.platform} not yet implemented` },
            { status: 501 }
        );
    } catch (error: any) {
        console.error('Scrape error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to scrape content' },
            { status: 500 }
        );
    }
}
