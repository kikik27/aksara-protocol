import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { authenticateRequest } from '@/lib/auth';
import { generateContentSchema } from '@/lib/validators';
import { getViralHooks } from '@/lib/services/apify';
import { generateContentOptions } from '@/lib/services/ai';
import { calculatePricing } from '@/lib/services/pricing';

// POST - Generate content options
export async function POST(request: NextRequest) {
    try {
        const auth = await authenticateRequest(request);

        if (!auth.authenticated) {
            return NextResponse.json({ error: auth.error }, { status: 401 });
        }

        const body = await request.json();
        const data = generateContentSchema.parse(body);

        // Get user from database
        const user = await prisma.user.findUnique({
            where: { privyUserId: auth.userId },
            include: {
                profiles: {
                    where: {
                        platform: data.platform,
                        isActive: true,
                    },
                },
            },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Get user's custom prompt for this platform
        const userProfile = user.profiles[0];
        const customPrompt = userProfile?.customPrompt;

        // Get viral hooks if requested
        let viralHooks: string[] = [];
        if (data.useViralHooks) {
            viralHooks = await getViralHooks({
                platform: data.platform,
                keywords: data.hookCategories || [],
                limit: 3,
            });
        }

        // Calculate pricing
        const pricing = calculatePricing({
            inputText: data.inputText,
            customPrompt: customPrompt || undefined,
            useViralHooks: data.useViralHooks,
            hooksCount: viralHooks.length,
            platform: data.platform,
        });

        // Check if user has enough coins
        if (Number(user.coinBalance) < pricing.coinCost) {
            return NextResponse.json(
                {
                    error: 'Insufficient coins',
                    required: pricing.coinCost,
                    balance: user.coinBalance.toString(),
                },
                { status: 402 }
            );
        }

        // Generate content options
        const aiResult = await generateContentOptions({
            inputText: data.inputText,
            platform: data.platform,
            customPrompt: customPrompt || undefined,
            viralHooks,
            optionsCount: 3,
            model: data.model, // Allow user to select model
        });

        // Save to database (status: DRAFT)
        const generatedContent = await prisma.generatedContent.create({
            data: {
                userId: user.id,
                inputText: data.inputText,
                selectedPlatform: data.platform,
                selectedHooks: viralHooks,
                generatedOptions: aiResult.options,
                coinCost: pricing.coinCost,
                complexityScore: pricing.complexityScore,
                tokenCount: pricing.tokenCount,
                status: 'DRAFT',
            },
        });

        return NextResponse.json({
            success: true,
            contentId: generatedContent.id,
            options: aiResult.options,
            pricing: {
                coinCost: pricing.coinCost,
                complexityScore: pricing.complexityScore,
                tokenCount: pricing.tokenCount,
            },
            usage: aiResult.usage,
            model: aiResult.model,
            viralHooks,
        });
    } catch (error: any) {
        console.error('Generate content error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to generate content' },
            { status: 500 }
        );
    }
}
