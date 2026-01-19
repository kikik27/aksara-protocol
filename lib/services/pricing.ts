import { encoding_for_model } from 'tiktoken';
import { config } from '../config';

/**
 * Calculate complexity score based on content generation parameters
 * Returns a score from 1-10
 */
export function calculateComplexity(params: {
    useViralHooks: boolean;
    hooksCount: number;
    hasCustomPrompt: boolean;
    platform: string;
}): number {
    let score = 1; // Base score

    // Viral hooks add complexity
    if (params.useViralHooks) {
        score += 2;
        score += Math.min(params.hooksCount * 0.5, 3); // Max +3 for hooks
    }

    // Custom prompts add complexity
    if (params.hasCustomPrompt) {
        score += 2;
    }

    // Some platforms require more careful content
    if (params.platform === 'LINKEDIN') {
        score += 1; // Professional tone is more complex
    }

    // Cap at 10
    return Math.min(Math.round(score), 10);
}

/**
 * Count tokens in text using tiktoken
 * Uses GPT-4 encoding as a standard
 */
export function countTokens(text: string): number {
    try {
        const encoder = encoding_for_model('gpt-4');
        const tokens = encoder.encode(text);
        encoder.free();
        return tokens.length;
    } catch (error) {
        console.error('Error counting tokens:', error);
        // Fallback: rough estimate (1 token ≈ 4 characters)
        return Math.ceil(text.length / 4);
    }
}

/**
 * Calculate coin cost based on complexity and context length
 * Formula: baseCost + (complexityMultiplier * complexityScore) + (contextMultiplier * tokenCount / 1000)
 */
export function calculateCoinCost(params: {
    complexityScore: number;
    tokenCount: number;
}): number {
    const { baseCost, complexityMultiplier, contextMultiplier } = config.pricing;

    const complexityCost = complexityMultiplier * params.complexityScore;
    const contextCost = contextMultiplier * (params.tokenCount / 1000);

    const totalCost = baseCost + complexityCost + contextCost;

    // Round to 2 decimal places
    return Math.round(totalCost * 100) / 100;
}

/**
 * Calculate pricing for content generation
 */
export function calculatePricing(params: {
    inputText: string;
    customPrompt?: string;
    useViralHooks: boolean;
    hooksCount: number;
    platform: string;
}) {
    // Combine all text for token counting
    const fullText = [params.inputText, params.customPrompt || ''].join('\n');
    const tokenCount = countTokens(fullText);

    // Calculate complexity
    const complexityScore = calculateComplexity({
        useViralHooks: params.useViralHooks,
        hooksCount: params.hooksCount,
        hasCustomPrompt: !!params.customPrompt,
        platform: params.platform,
    });

    // Calculate cost
    const coinCost = calculateCoinCost({
        complexityScore,
        tokenCount,
    });

    return {
        complexityScore,
        tokenCount,
        coinCost,
    };
}
