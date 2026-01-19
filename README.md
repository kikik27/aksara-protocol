# Social Media AI Optimization API

API backend untuk platform optimasi konten sosial media menggunakan AI dengan fitur scraping konten viral, custom user prompts, dan pembayaran Web3.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: PostgreSQL dengan Prisma ORM
- **Authentication**: Privy (Web3 wallet + email/social)
- **AI**: OpenRouter / Google AI Studio
- **Scraping**: Apify (Twitter), PhantomBuster (LinkedIn, Instagram)
- **Payment**: X402 (Web3)

## Setup

1. **Install dependencies**
```bash
npm install
```

2. **Configure environment variables**
Copy `.env.example` to `.env` and fill in your API keys:
```bash
cp .env.example .env
```

3. **Setup database**
```bash
# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# (Optional) Open Prisma Studio to view database
npx prisma studio
```

4. **Run development server**
```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

## API Testing

### 📦 Postman Collection (Recommended)

Import Postman collection untuk testing yang mudah:

1. **Import files**:
   - `postman_collection.json` - Complete API collection
   - `postman_environment.json` - Environment variables

2. **Setup**:
   - Pilih environment "Social Media AI - Local"
   - Set `privy_access_token` dengan token dari Privy
   - Run requests!

📖 **Detailed Guide**: [POSTMAN_GUIDE.md](./POSTMAN_GUIDE.md)

### 🔧 cURL Examples

Untuk quick testing tanpa Postman:

```bash
# Set token
export PRIVY_TOKEN="your_token_here"
export BASE_URL="http://localhost:3000/api"

# Login
curl -X POST "$BASE_URL/auth/privy" \
  -H "Content-Type: application/json" \
  -d "{\"accessToken\":\"$PRIVY_TOKEN\"}"

# Generate content
curl -X POST "$BASE_URL/content/generate" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "AI is amazing",
    "platform": "TWITTER",
    "useViralHooks": true
  }'
```

📖 **More Examples**: [CURL_EXAMPLES.md](./CURL_EXAMPLES.md)

### 📚 Full API Documentation

Complete API reference: [API_DOCS.md](./API_DOCS.md)

## API Endpoints

### Authentication

**POST** `/api/auth/privy`
- Verify Privy token dan create/update user
- Body: `{ "accessToken": "privy_token" }`
- Returns: User data dengan coin balance

### Profile Management

**GET** `/api/profile`
- Get user profiles untuk semua platforms
- Headers: `Authorization: Bearer <privy_token>`

**POST** `/api/profile`
- Create profile untuk platform tertentu
- Body: `{ "platform": "TWITTER", "customPrompt": "...", "tone": "...", "style": "...", "targetAudience": "..." }`

**PUT** `/api/profile`
- Update existing profile
- Body: `{ "platform": "TWITTER", "customPrompt": "..." }`

### Viral Content

**POST** `/api/viral-content/scrape`
- Trigger scraping viral content
- Body: `{ "platform": "TWITTER", "keywords": ["ai", "tech"], "limit": 10 }`

**GET** `/api/viral-content/hooks?platform=TWITTER&keywords=ai,tech&limit=5`
- Get viral hooks dari database

### AI Models

**GET** `/api/ai/models` - Get available models

**POST** `/api/ai/generate-image` - Generate image

### Content Generation

**POST** `/api/content/generate`
- Generate content options dengan AI
- Body: `{ "inputText": "...", "platform": "TWITTER", "useViralHooks": true, "hookCategories": ["tech"] }`
- Returns: Multiple content options + pricing info

**POST** `/api/content/approve`
- Approve content dan deduct coins
- Body: `{ "contentId": "uuid", "selectedOptionIndex": 0 }`

### Payment

**POST** `/api/payment/purchase`
- Purchase coins via Web3
- Body: `{ "amount": 100, "paymentMethod": "CRYPTO" }`

**POST** `/api/payment/webhook`
- X402 payment webhook (internal)

## Flow Diagram

```
1. User Login (Privy Web3 Auth)
   ↓
2. Create/Update Profile dengan Custom Prompts
   ↓
3. (Optional) Scrape Viral Content
   ↓
4. Generate Content
   - Input content idea
   - System fetch viral hooks
   - Combine dengan custom prompt
   - Calculate dynamic pricing
   - Generate options via AI
   ↓
5. User Review Options
   ↓
6. Approve & Deduct Coins
   ↓
7. (Optional) Purchase More Coins via Web3
```

## Dynamic Pricing

Coin cost dihitung berdasarkan:
- **Base Cost**: 10 coins
- **Complexity Score** (1-10): +5 coins per point
  - Viral hooks usage
  - Custom prompts
  - Platform complexity
- **Context Length**: +2 coins per 1000 tokens

Formula: `baseCost + (complexityMultiplier × complexityScore) + (contextMultiplier × tokenCount / 1000)`

## Database Schema

- **User**: Wallet address, email, coin balance
- **UserProfile**: Custom prompts per platform
- **ViralContent**: Scraped viral posts
- **GeneratedContent**: Content history dengan pricing
- **Transaction**: Payment history

## Development

```bash
# Run dev server
npm run dev

# Generate Prisma client after schema changes
npx prisma generate

# Create new migration
npx prisma migrate dev --name migration_name

# View database
npx prisma studio
```

## Notes

- New users mendapat 100 free coins
- Privy package deprecated, consider migrating to `@privy-io/node`
- X402 dan PhantomBuster integration perlu konfigurasi agent IDs
- Apify Twitter scraper memerlukan valid API token
