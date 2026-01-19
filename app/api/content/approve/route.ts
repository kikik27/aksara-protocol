import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { authenticateRequest } from '@/lib/auth';
import { approveContentSchema } from '@/lib/validators';
import { deductCoins } from '@/lib/services/payment';

// POST - Approve content and deduct coins
export async function POST(request: NextRequest) {
    try {
        const auth = await authenticateRequest(request);

        if (!auth.authenticated) {
            return NextResponse.json({ error: auth.error }, { status: 401 });
        }

        const body = await request.json();
        const data = approveContentSchema.parse(body);

        // Get user from database
        const user = await prisma.user.findUnique({
            where: { privyUserId: auth.userId },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Get the generated content
        const content = await prisma.generatedContent.findUnique({
            where: { id: data.contentId },
        });

        if (!content) {
            return NextResponse.json(
                { error: 'Content not found' },
                { status: 404 }
            );
        }

        // Verify ownership
        if (content.userId !== user.id) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 403 }
            );
        }

        // Check if already approved
        if (content.status === 'APPROVED') {
            return NextResponse.json(
                { error: 'Content already approved' },
                { status: 400 }
            );
        }

        // Get selected option
        const options = content.generatedOptions as string[];
        if (data.selectedOptionIndex >= options.length) {
            return NextResponse.json(
                { error: 'Invalid option index' },
                { status: 400 }
            );
        }

        const selectedOption = options[data.selectedOptionIndex];

        // Deduct coins
        const success = await deductCoins(user.id, Number(content.coinCost));

        if (!success) {
            return NextResponse.json(
                { error: 'Insufficient coins' },
                { status: 402 }
            );
        }

        // Update content status
        const updatedContent = await prisma.generatedContent.update({
            where: { id: content.id },
            data: {
                selectedOption,
                status: 'APPROVED',
            },
        });

        // Get updated user balance
        const updatedUser = await prisma.user.findUnique({
            where: { id: user.id },
            select: { coinBalance: true },
        });

        return NextResponse.json({
            success: true,
            content: {
                id: updatedContent.id,
                selectedOption: updatedContent.selectedOption,
                status: updatedContent.status,
            },
            newBalance: updatedUser?.coinBalance.toString(),
        });
    } catch (error: any) {
        console.error('Approve content error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to approve content' },
            { status: 500 }
        );
    }
}
