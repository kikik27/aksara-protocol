import { z } from 'zod';

// Auth validation
export const privyAuthSchema = z.object({
    accessToken: z.string().min(1, 'Access token is required'),
});

// Profile validation
export const createProfileSchema = z.object({
    platform: z.enum(['LINKEDIN', 'INSTAGRAM', 'TWITTER', 'FACEBOOK', 'TIKTOK']),
    customPrompt: z.string().optional(),
    tone: z.string().optional(),
    style: z.string().optional(),
    targetAudience: z.string().optional(),
});

export const updateProfileSchema = createProfileSchema.partial();

// Content generation validation
export const generateContentSchema = z.object({
    inputText: z.string().min(10, 'Input text must be at least 10 characters').max(2000),
    platform: z.enum(['LINKEDIN', 'INSTAGRAM', 'TWITTER', 'FACEBOOK', 'TIKTOK']),
    useViralHooks: z.boolean().default(true),
    hookCategories: z.array(z.string()).optional(),
    model: z.string().optional(), // Allow model selection
});

// Content approval validation
export const approveContentSchema = z.object({
    contentId: z.string().uuid(),
    selectedOptionIndex: z.number().int().min(0),
});

// Viral content scraping validation
export const scrapeViralContentSchema = z.object({
    platform: z.enum(['LINKEDIN', 'INSTAGRAM', 'TWITTER', 'FACEBOOK', 'TIKTOK']),
    keywords: z.array(z.string()).optional(),
    limit: z.number().int().min(1).max(100).default(10),
});

// Payment validation
export const purchaseCoinsSchema = z.object({
    amount: z.number().positive(),
    paymentMethod: z.enum(['CRYPTO', 'FIAT']),
});
