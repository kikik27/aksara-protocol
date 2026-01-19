import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { authenticateRequest } from '@/lib/auth';

/**
 * GET /api/user/profile
 * Get current user profile with authentication
 */
export async function GET(request: NextRequest) {
    try {
        // Authenticate request
        const auth = await authenticateRequest(request);

        if (!auth.authenticated) {
            return NextResponse.json(
                { error: auth.error || 'Unauthorized' },
                { status: 401 }
            );
        }

        // Get user from database using Privy user ID
        const user = await prisma.user.findUnique({
            where: { privyUserId: auth.userId },
            include: {
                profiles: {
                    select: {
                        id: true,
                        platform: true,
                        username: true,
                        createdAt: true,
                    },
                },
            },
        });

        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            user: {
                id: user.id,
                privyUserId: user.privyUserId,
                walletAddress: user.walletAddress,
                email: user.email,
                coinBalance: user.coinBalance.toString(),
                profiles: user.profiles,
                createdAt: user.createdAt,
                updatedAt: user.updatedAt,
            },
        });
    } catch (error: any) {
        console.error('Profile fetch error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch profile' },
            { status: 500 }
        );
    }
}
