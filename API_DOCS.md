# Social Media AI Optimization API Documentation

**Base URL**: `http://localhost:3000/api` (development)

**Version**: 1.0.0

---

## Authentication

All endpoints (except `/auth/privy`) require authentication via Privy access token.

**Header**:
```
Authorization: Bearer <privy_access_token>
```

---

## Endpoints

### 1. Authentication

#### POST `/auth/privy`

Authenticate user with Privy Web3 wallet or email.

**Request Body**:
```json
{
  "accessToken": "string" // Privy access token from client
}
```

**Response** (200):
```json
{
  "success": true,
  "user": {
    "id": "uuid",
    "walletAddress": "0x...",
    "email": "user@example.com",
    "coinBalance": "100.00",
    "profiles": []
  }
}
```

**Notes**:
- New users receive 100 free coins
- Auto-creates user if not exists

---

### 2. Profile Management

#### GET `/profile`

Get all user profiles.

**Response** (200):
```json
{
  "success": true,
  "profiles": [
    {
      "id": "uuid",
      "platform": "TWITTER",
      "customPrompt": "Write casual, engaging content...",
      "tone": "casual",
      "style": "engaging",
      "targetAudience": "Tech enthusiasts",
      "isActive": true
    }
  ]
}
```

#### POST `/profile`

Create a new profile for a platform.

**Request Body**:
```json
{
  "platform": "TWITTER", // LINKEDIN | INSTAGRAM | TWITTER | FACEBOOK | TIKTOK
  "customPrompt": "Write in casual tone with emojis...",
  "tone": "casual",
  "style": "engaging",
  "targetAudience": "Tech enthusiasts aged 25-35"
}
```

**Response** (200):
```json
{
  "success": true,
  "profile": {
    "id": "uuid",
    "platform": "TWITTER",
    "customPrompt": "...",
    "isActive": true
  }
}
```

#### PUT `/profile`

Update existing profile.

**Request Body**:
```json
{
  "platform": "TWITTER",
  "customPrompt": "Updated prompt...",
  "tone": "professional"
}
```

---

### 3. AI Models

#### GET `/ai/models`

Get available AI models for text and image generation.

**Response** (200):
```json
{
  "success": true,
  "models": {
    "text": {
      "fast": "google/gemini-2.0-flash-exp:free",
      "balanced": "anthropic/claude-3.5-sonnet",
      "advanced": "openai/gpt-4-turbo"
    },
    "image": {
      "fast": "black-forest-labs/flux-schnell",
      "quality": "black-forest-labs/flux-pro",
      "creative": "stability-ai/stable-diffusion-3.5-large"
    }
  }
}
```

---

### 4. Content Generation

#### POST `/content/generate`

Generate social media content with AI.

**Request Body**:
```json
{
  "inputText": "I just learned about Next.js 15 AI features",
  "platform": "TWITTER",
  "useViralHooks": true,
  "hookCategories": ["ai", "nextjs"],
  "model": "google/gemini-2.0-flash-exp:free" // Optional, defaults to fast model
}
```

**Response** (200):
```json
{
  "success": true,
  "contentId": "uuid",
  "options": [
    "🚀 Just discovered Next.js 15's AI features...",
    "Hot take: Next.js 15's AI integration is a game-changer...",
    "If you're not using Next.js 15's AI features yet..."
  ],
  "pricing": {
    "coinCost": 23.5,
    "complexityScore": 5,
    "tokenCount": 156
  },
  "usage": {
    "promptTokens": 120,
    "completionTokens": 85,
    "totalTokens": 205
  },
  "model": "google/gemini-2.0-flash-exp:free",
  "viralHooks": [
    "Just discovered...",
    "Hot take:",
    "If you're not using..."
  ]
}
```

**Pricing Formula**:
```
coinCost = baseCost + (complexityMultiplier × complexityScore) + (contextMultiplier × tokenCount / 1000)

Default values:
- baseCost: 10 coins
- complexityMultiplier: 5 coins/point
- contextMultiplier: 2 coins/1000 tokens
```

**Complexity Factors**:
- Base: 1 point
- Viral hooks usage: +2 points
- Number of hooks: +0.5 per hook (max +3)
- Custom prompts: +2 points
- LinkedIn platform: +1 point

**Error** (402 - Insufficient Coins):
```json
{
  "error": "Insufficient coins",
  "required": 23.5,
  "balance": "10.00"
}
```

#### POST `/content/approve`

Approve generated content and deduct coins.

**Request Body**:
```json
{
  "contentId": "uuid",
  "selectedOptionIndex": 0 // Index of selected option (0-2)
}
```

**Response** (200):
```json
{
  "success": true,
  "content": {
    "id": "uuid",
    "selectedOption": "🚀 Just discovered Next.js 15's AI features...",
    "status": "APPROVED"
  },
  "newBalance": "76.50"
}
```

---

### 5. Image Generation

#### POST `/ai/generate-image`

Generate image using AI.

**Request Body**:
```json
{
  "prompt": "A futuristic cityscape with flying cars at sunset",
  "model": "black-forest-labs/flux-schnell" // Optional
}
```

**Response** (200):
```json
{
  "success": true,
  "imageUrl": "https://...",
  "usage": {
    "promptTokens": 15,
    "completionTokens": 0,
    "totalTokens": 15
  },
  "model": "black-forest-labs/flux-schnell",
  "coinCost": 50,
  "newBalance": "50.00"
}
```

**Notes**:
- Fixed cost: 50 coins per image
- Coins deducted immediately

---

### 6. Viral Content

#### POST `/viral-content/scrape`

Trigger scraping of viral content (Twitter only).

**Request Body**:
```json
{
  "platform": "TWITTER",
  "keywords": ["ai", "tech", "startup"],
  "limit": 10 // Max 100
}
```

**Response** (200):
```json
{
  "success": true,
  "message": "Scraped 10 viral tweets",
  "count": 10
}
```

**Notes**:
- Requires Apify API token
- Rate limited: 10 requests/hour

#### GET `/viral-content/hooks`

Get viral hooks from database.

**Query Parameters**:
- `platform`: TWITTER | LINKEDIN | etc.
- `keywords`: Comma-separated keywords
- `limit`: Number of hooks (default: 5)

**Example**: `/viral-content/hooks?platform=TWITTER&keywords=ai,tech&limit=5`

**Response** (200):
```json
{
  "success": true,
  "hooks": [
    "Just discovered...",
    "Hot take:",
    "If you're not using...",
    "Here's why...",
    "Thread 🧵"
  ],
  "count": 5
}
```

---

### 7. Payment

#### POST `/payment/purchase`

Purchase coins via Web3 (X402).

**Request Body**:
```json
{
  "amount": 100, // Number of coins
  "paymentMethod": "CRYPTO" // or "FIAT"
}
```

**Response** (200):
```json
{
  "success": true,
  "payment": {
    "paymentId": "x402_payment_id",
    "paymentUrl": "https://x402.com/pay/..."
  }
}
```

**Notes**:
- User redirects to `paymentUrl` to complete payment
- Webhook updates balance automatically

#### POST `/payment/webhook`

X402 payment webhook (internal use only).

**Headers**:
```
x-x402-signature: <webhook_signature>
```

**Request Body**:
```json
{
  "paymentId": "string",
  "status": "completed", // or "failed"
  "txHash": "0x...",
  "amount": 100,
  "metadata": {}
}
```

---

## Error Responses

### 401 Unauthorized
```json
{
  "error": "Invalid or expired token"
}
```

### 402 Payment Required
```json
{
  "error": "Insufficient coins",
  "required": 23.5,
  "balance": "10.00"
}
```

### 404 Not Found
```json
{
  "error": "User not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Failed to generate content"
}
```

---

## Rate Limits

- Content generation: 50 requests/day per user
- Viral content scraping: 10 requests/hour per user
- Image generation: Based on coin balance

---

## Data Models

### Platform Enum
```
LINKEDIN | INSTAGRAM | TWITTER | FACEBOOK | TIKTOK
```

### Content Status
```
DRAFT | APPROVED | POSTED
```

### Transaction Type
```
PURCHASE | DEDUCTION | REFUND
```

### Transaction Status
```
PENDING | COMPLETED | FAILED
```

---

## SDK Examples

### JavaScript/TypeScript

```typescript
// 1. Authenticate
const authResponse = await fetch('http://localhost:3000/api/auth/privy', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ accessToken: privyToken })
});
const { user } = await authResponse.json();

// 2. Create Profile
await fetch('http://localhost:3000/api/profile', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${privyToken}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    platform: 'TWITTER',
    customPrompt: 'Write casual, engaging content with emojis'
  })
});

// 3. Generate Content
const generateResponse = await fetch('http://localhost:3000/api/content/generate', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${privyToken}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    inputText: 'Just learned about Next.js 15 AI features',
    platform: 'TWITTER',
    useViralHooks: true,
    model: 'google/gemini-2.0-flash-exp:free'
  })
});
const { contentId, options, pricing, usage } = await generateResponse.json();

// 4. Approve Content
await fetch('http://localhost:3000/api/content/approve', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${privyToken}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    contentId,
    selectedOptionIndex: 0
  })
});
```

### cURL

```bash
# Authenticate
curl -X POST http://localhost:3000/api/auth/privy \
  -H "Content-Type: application/json" \
  -d '{"accessToken":"privy_token"}'

# Generate Content
curl -X POST http://localhost:3000/api/content/generate \
  -H "Authorization: Bearer privy_token" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "Just learned about Next.js 15",
    "platform": "TWITTER",
    "useViralHooks": true,
    "model": "google/gemini-2.0-flash-exp:free"
  }'

# Get Available Models
curl -X GET http://localhost:3000/api/ai/models \
  -H "Authorization: Bearer privy_token"
```

---

## Changelog

### v1.0.0 (2026-01-19)
- Initial release
- Web3 authentication via Privy
- Multi-model AI content generation
- Dynamic pricing system
- Viral content scraping
- Image generation support
- Web3 payment integration
