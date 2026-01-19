import { ApifyClient } from 'apify-client';
import { config } from '../config';
import { prisma } from '../db';

const apifyClient = new ApifyClient({
    token: config.apify.apiToken,
});

/**
 * Scrape viral tweets from Twitter/X using Apify
 */
export async function scrapeTwitterContent(params: {
    keywords?: string[];
    limit?: number;
}): Promise<any[]> {
    const { keywords = [], limit = 10 } = params;

    try {
        // Use Apify's Twitter Scraper actor
        const run = await apifyClient.actor('apify/twitter-scraper').call({
            searchTerms: keywords,
            maxItems: limit,
            sort: 'Top', // Get top/viral tweets
        });

        // Wait for the run to finish and fetch results
        const { items } = await apifyClient.dataset(run.defaultDatasetId).listItems();

        // Transform and save to database
        const savedContent = await Promise.all(
            items.map(async (item: any) => {
                return await prisma.viralContent.create({
                    data: {
                        platform: 'TWITTER',
                        contentText: item.text || '',
                        mediaUrls: item.media || [],
                        engagementScore: (item.likeCount || 0) + (item.retweetCount || 0),
                        likes: item.likeCount || 0,
                        shares: item.retweetCount || 0,
                        comments: item.replyCount || 0,
                        categories: keywords,
                        scrapedAt: new Date(),
                    },
                });
            })
        );

        return savedContent;
    } catch (error) {
        console.error('Apify Twitter scraping failed:', error);
        throw new Error('Failed to scrape Twitter content');
    }
}

/**
 * Get viral content from database based on context
 */
export async function getViralHooks(params: {
    platform: string;
    keywords?: string[];
    limit?: number;
}): Promise<string[]> {
    const { platform, keywords = [], limit = 5 } = params;

    const where: any = {
        platform: platform as any,
        isActive: true,
    };

    // Filter by keywords if provided
    if (keywords.length > 0) {
        where.OR = keywords.map((keyword) => ({
            contentText: {
                contains: keyword,
                mode: 'insensitive',
            },
        }));
    }

    const viralContent = await prisma.viralContent.findMany({
        where,
        orderBy: {
            engagementScore: 'desc',
        },
        take: limit,
    });

    // Extract hooks (first sentence or key phrase)
    return viralContent.map((content: { contentText: string }) => {
        const text = content.contentText;
        // Get first sentence or first 100 characters
        const firstSentence = text.split(/[.!?]/)[0];
        return firstSentence.length > 0 ? firstSentence : text.substring(0, 100);
    });
}
