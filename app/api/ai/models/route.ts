import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';
import { getAvailableModels } from '@/lib/services/ai';

// GET - Get available AI models
export async function GET(request: NextRequest) {
    try {
        const auth = await authenticateRequest(request);

        if (!auth.authenticated) {
            return NextResponse.json({ error: auth.error }, { status: 401 });
        }

        const models = getAvailableModels();

        return NextResponse.json({
            success: true,
            models,
        });
    } catch (error: any) {
        console.error('Get models error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to fetch models' },
            { status: 500 }
        );
    }
}
