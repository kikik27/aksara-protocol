import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { generateText, generateObject } from 'ai';
import { config } from '../config';
import { z } from 'zod';

// Initialize OpenRouter provider
const openrouter = createOpenRouter({
    apiKey: config.openrouter.apiKey,
});

interface GenerationParams {
    prompt: string;
    model?: string;
    maxTokens?: number;
    temperature?: number;
}

interface GenerationResult {
    content: string;
    usage: {
        promptTokens: number;
        completionTokens: number;
        totalTokens: number;
    };
    model: string;
}

/**
 * Generate content using OpenRouter with token tracking
 */
export async function generateAIContent(params: GenerationParams): Promise<GenerationResult> {
    const { prompt, model, maxTokens, temperature } = params;

    const selectedModel = model || config.ai.defaultTextModel;

    const result = await generateText({
        model: openrouter(selectedModel),
        prompt,
        ...(maxTokens && { maxTokens }),
        ...(temperature !== undefined && { temperature }),
    });

    // Type assertion for usage - AI SDK types may be incomplete
    const usage: any = result.usage || {};

    return {
        content: result.text,
        usage: {
            promptTokens: Number(usage.promptTokens) || 0,
            completionTokens: Number(usage.completionTokens) || 0,
            totalTokens: Number(usage.totalTokens) || 0,
        },
        model: selectedModel,
    };
}

/**
 * Generate multiple content options for social media
 */
export async function generateContentOptions(params: {
    inputText: string;
    platform: string;
    customPrompt?: string;
    viralHooks?: string[];
    optionsCount?: number;
    model?: string;
}): Promise<{
    options: string[];
    usage: {
        promptTokens: number;
        completionTokens: number;
        totalTokens: number;
    };
    model: string;
}> {
    const { inputText, platform, customPrompt, viralHooks, optionsCount = 3, model } = params;

    // Build the prompt
    let prompt = `You are a social media content expert. Generate ${optionsCount} different engaging posts for ${platform}.

User's content idea: ${inputText}

`;

    if (customPrompt) {
        prompt += `User's custom instructions: ${customPrompt}\n\n`;
    }

    if (viralHooks && viralHooks.length > 0) {
        prompt += `Incorporate these viral hooks/patterns:\n${viralHooks.map((h, i) => `${i + 1}. ${h}`).join('\n')}\n\n`;
    }

    prompt += `Generate ${optionsCount} unique, engaging posts optimized for ${platform}.`;

    // Use structured output with Zod schema
    const ContentOptionsSchema = z.object({
        posts: z.array(z.string()).length(optionsCount),
    });

    const selectedModel = model || config.ai.defaultTextModel;

    const result = await generateObject({
        model: openrouter(selectedModel),
        schema: ContentOptionsSchema,
        prompt,
    });

    // Type assertion for usage
    const usage: any = result.usage || {};

    return {
        options: result.object.posts,
        usage: {
            promptTokens: Number(usage.promptTokens) || 0,
            completionTokens: Number(usage.completionTokens) || 0,
            totalTokens: Number(usage.totalTokens) || 0,
        },
        model: selectedModel,
    };
}

/**
 * Generate image using OpenRouter image models
 */
export async function generateImage(params: {
    prompt: string;
    model?: string;
}): Promise<{
    imageUrl: string;
    usage: {
        promptTokens: number;
        completionTokens: number;
        totalTokens: number;
    };
    model: string;
}> {
    const { prompt, model } = params;
    const selectedModel = model || config.ai.defaultImageModel;

    const result = await generateText({
        model: openrouter(selectedModel),
        prompt,
    });

    // OpenRouter image models return image URLs in the response
    const imageUrl = result.text.trim();

    // Type assertion for usage
    const usage: any = result.usage || {};

    return {
        imageUrl,
        usage: {
            promptTokens: Number(usage.promptTokens) || 0,
            completionTokens: Number(usage.completionTokens) || 0,
            totalTokens: Number(usage.totalTokens) || 0,
        },
        model: selectedModel,
    };
}

/**
 * Get available models
 */
export function getAvailableModels() {
    return {
        text: config.ai.textModels,
        image: config.ai.imageModels,
    };
}

/**
 * Calculate estimated cost based on model and token usage
 * This is a simplified version - actual costs depend on OpenRouter pricing
 */
export function estimateCost(params: {
    model: string;
    promptTokens: number;
    completionTokens: number;
}): number {
    // Simplified cost calculation
    // In production, fetch actual pricing from OpenRouter API
    const costPerMillionTokens: Record<string, { prompt: number; completion: number }> = {
        'google/gemini-2.0-flash-exp:free': { prompt: 0, completion: 0 },
        'anthropic/claude-3.5-sonnet': { prompt: 3, completion: 15 },
        'openai/gpt-4-turbo': { prompt: 10, completion: 30 },
    };

    const pricing = costPerMillionTokens[params.model] || { prompt: 1, completion: 3 };

    const promptCost = (params.promptTokens / 1_000_000) * pricing.prompt;
    const completionCost = (params.completionTokens / 1_000_000) * pricing.completion;

    return promptCost + completionCost;
}
