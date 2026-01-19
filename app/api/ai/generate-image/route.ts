import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { authenticateRequest } from '@/lib/auth';
import { generateImage } from '@/lib/services/ai';
import { deductCoins } from '@/lib/services/payment';
import { z } from 'zod';

const generateImageSchema = z.object({
    prompt: z.string().min(10, 'Prompt must be at least 10 characters'),
    model: z.string().optional(),
});

// POST - Generate image
export async function POST(request: NextRequest) {
    try {
        const auth = await authenticateRequest(request);

        if (!auth.authenticated) {
            return NextResponse.json({ error: auth.error }, { status: 401 });
        }

        const body = await request.json();
        const data = generateImageSchema.parse(body);

        // Get user from database
        const user = await prisma.user.findUnique({
            where: { privyUserId: auth.userId },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Image generation costs more - fixed 50 coins
        const imageCost = 50;

        if (Number(user.coinBalance) < imageCost) {
            return NextResponse.json(
                {
                    error: 'Insufficient coins',
                    required: imageCost,
                    balance: user.coinBalance.toString(),
                },
                { status: 402 }
            );
        }

        // Generate image
        const result = await generateImage({
            prompt: data.prompt,
            model: data.model,
        });

        // Deduct coins
        await deductCoins(user.id, imageCost);

        // Get updated balance
        const updatedUser = await prisma.user.findUnique({
            where: { id: user.id },
            select: { coinBalance: true },
        });

        return NextResponse.json({
            success: true,
            imageUrl: result.imageUrl,
            usage: result.usage,
            model: result.model,
            coinCost: imageCost,
            newBalance: updatedUser?.coinBalance.toString(),
        });
    } catch (error: any) {
        console.error('Generate image error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to generate image' },
            { status: 500 }
        );
    }
}
