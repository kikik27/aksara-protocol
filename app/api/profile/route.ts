import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { authenticateRequest } from '@/lib/auth';
import { createProfileSchema, updateProfileSchema } from '@/lib/validators';

// GET - Retrieve user profiles
export async function GET(request: NextRequest) {
    try {
        const auth = await authenticateRequest(request);

        if (!auth.authenticated) {
            return NextResponse.json({ error: auth.error }, { status: 401 });
        }

        // Get user from database
        const user = await prisma.user.findUnique({
            where: { privyUserId: auth.userId },
            include: {
                profiles: {
                    where: { isActive: true },
                },
            },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            profiles: user.profiles,
        });
    } catch (error: any) {
        console.error('Get profiles error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch profiles' },
            { status: 500 }
        );
    }
}

// POST - Create user profile
export async function POST(request: NextRequest) {
    try {
        const auth = await authenticateRequest(request);

        if (!auth.authenticated) {
            return NextResponse.json({ error: auth.error }, { status: 401 });
        }

        const body = await request.json();
        const data = createProfileSchema.parse(body);

        // Get user from database
        const user = await prisma.user.findUnique({
            where: { privyUserId: auth.userId },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Check if profile already exists for this platform
        const existingProfile = await prisma.userProfile.findUnique({
            where: {
                userId_platform: {
                    userId: user.id,
                    platform: data.platform,
                },
            },
        });

        if (existingProfile) {
            return NextResponse.json(
                { error: 'Profile already exists for this platform' },
                { status: 400 }
            );
        }

        // Create profile
        const profile = await prisma.userProfile.create({
            data: {
                userId: user.id,
                ...data,
            },
        });

        return NextResponse.json({
            success: true,
            profile,
        });
    } catch (error: any) {
        console.error('Create profile error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create profile' },
            { status: 500 }
        );
    }
}

// PUT - Update user profile
export async function PUT(request: NextRequest) {
    try {
        const auth = await authenticateRequest(request);

        if (!auth.authenticated) {
            return NextResponse.json({ error: auth.error }, { status: 401 });
        }

        const body = await request.json();
        const { platform, ...updateData } = updateProfileSchema.parse(body);

        if (!platform) {
            return NextResponse.json(
                { error: 'Platform is required' },
                { status: 400 }
            );
        }

        // Get user from database
        const user = await prisma.user.findUnique({
            where: { privyUserId: auth.userId },
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Update profile
        const profile = await prisma.userProfile.update({
            where: {
                userId_platform: {
                    userId: user.id,
                    platform,
                },
            },
            data: updateData,
        });

        return NextResponse.json({
            success: true,
            profile,
        });
    } catch (error: any) {
        console.error('Update profile error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to update profile' },
            { status: 500 }
        );
    }
}
