import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { verifyPrivyToken, getUserFromPrivy, extractWalletAddress, extractEmail } from '@/lib/auth';
import { privyAuthSchema } from '@/lib/validators';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Validate request
        const { accessToken } = privyAuthSchema.parse(body);

        // Verify Privy token
        const verifiedClaims = await verifyPrivyToken(accessToken);

        if (!verifiedClaims) {
            return NextResponse.json(
                { error: 'Invalid or expired token' },
                { status: 401 }
            );
        }

        // Get full user info from Privy
        const privyUser = await getUserFromPrivy(verifiedClaims.userId);

        if (!privyUser) {
            return NextResponse.json(
                { error: 'User not found in Privy' },
                { status: 404 }
            );
        }

        // Extract user details
        const walletAddress = extractWalletAddress(privyUser);
        const email = extractEmail(privyUser);

        // Check if user exists in our database
        let user = await prisma.user.findUnique({
            where: { privyUserId: verifiedClaims.userId },
            include: {
                profiles: true,
            },
        });

        if (!user) {
            // Create new user
            user = await prisma.user.create({
                data: {
                    privyUserId: verifiedClaims.userId,
                    walletAddress,
                    email,
                    coinBalance: 100, // Give new users 100 free coins
                },
                include: {
                    profiles: true,
                },
            });
        } else {
            // Update existing user
            user = await prisma.user.update({
                where: { id: user.id },
                data: {
                    walletAddress,
                    email,
                    updatedAt: new Date(),
                },
                include: {
                    profiles: true,
                },
            });
        }

        return NextResponse.json({
            success: true,
            user: {
                id: user.id,
                walletAddress: user.walletAddress,
                email: user.email,
                coinBalance: user.coinBalance.toString(),
                profiles: user.profiles,
            },
        });
    } catch (error: any) {
        console.error('Auth error:', error);
        return NextResponse.json(
            { error: error.message || 'Authentication failed' },
            { status: 500 }
        );
    }
}
