export const config = {
    // Pricing Configuration
    pricing: {
        baseCost: parseInt(process.env.BASE_COIN_COST || '10'),
        complexityMultiplier: parseInt(process.env.COMPLEXITY_MULTIPLIER || '5'),
        contextMultiplier: parseFloat(process.env.CONTEXT_MULTIPLIER || '2'),
    },

    // Supported Platforms
    platforms: ['LINKEDIN', 'INSTAGRAM', 'TWITTER', 'FACEBOOK', 'TIKTOK'] as const,

    // AI Model Configuration
    ai: {
        // Available models for content generation
        textModels: {
            'fast': 'google/gemini-2.0-flash-exp:free',
            'balanced': 'anthropic/claude-3.5-sonnet',
            'advanced': 'openai/gpt-4-turbo',
        },
        // Available models for image generation
        imageModels: {
            'fast': 'black-forest-labs/flux-schnell',
            'quality': 'black-forest-labs/flux-pro',
            'creative': 'stability-ai/stable-diffusion-3.5-large',
        },
        defaultTextModel: 'google/gemini-2.0-flash-exp:free',
        defaultImageModel: 'black-forest-labs/flux-schnell',
        maxTokens: 2000,
        temperature: 0.7,
    },

    // Rate Limits
    rateLimits: {
        contentGenerationPerDay: 50,
        viralContentScrapePerHour: 10,
    },

    // Content Generation
    contentGeneration: {
        optionsCount: 3, // Number of content options to generate
        maxInputLength: 2000,
    },

    // Privy Configuration
    privy: {
        appId: process.env.PRIVY_APP_ID!,
        appSecret: process.env.PRIVY_APP_SECRET!,
    },

    // External Services
    apify: {
        apiToken: process.env.APIFY_API_TOKEN!,
    },
    phantombuster: {
        apiKey: process.env.PHANTOMBUSTER_API_KEY!,
    },
    x402: {
        facilitatorUrl: process.env.X402_FACILITATOR_URL || 'https://x402.org/facilitator',
        receivingWallet: process.env.X402_RECEIVING_WALLET!,
        baseSepoliaRpcUrl: process.env.BASE_SEPOLIA_RPC_URL || 'https://sepolia.base.org',
        baseMainnetRpcUrl: process.env.BASE_MAINNET_RPC_URL,
    },
    openrouter: {
        apiKey: process.env.OPENROUTER_API_KEY!,
    },
} as const;
