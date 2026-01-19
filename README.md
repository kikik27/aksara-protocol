<div align="center">

# 🎯 AKSARA Protocol

### Web3-Native AI Content Intelligence Protocol

_Transforming single ideas into platform-optimized, viral-ready content across social channels_

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma)](https://www.prisma.io/)
[![Web3](https://img.shields.io/badge/Web3-Enabled-green?logo=web3.js)](https://web3js.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[Quick Start](#-quick-start) • [Features](#-key-features) • [API Docs](./API_DOCS.md) • [Architecture](#-architecture) • [Contributing](#-contributing)

</div>

---

## 🌟 What is AKSARA Protocol?

**AKSARA Protocol** is a Web3-native AI content intelligence protocol that empowers creators and digital teams to generate content tailored to user profiles and platform-specific characteristics. By combining user intent, platform context, and social signals, AKSARA transforms a single idea into relevant, consistent, and performance-ready content across multiple channels through an API-first approach with Web3-based incentive mechanisms.

### 💡 The Problem

- Content creators struggle to adapt content for different social platforms
- Manual optimization is time-consuming and inconsistent
- No unified system for leveraging viral patterns across platforms
- Traditional content tools lack Web3 integration and incentive alignment

### ✨ The Solution

AKSARA Protocol provides:

- **🎨 Multi-Platform Intelligence**: One idea → Platform-optimized variants
- **🔥 Viral Pattern Mining**: Scrape and analyze high-performing content
- **👤 User Intent Mapping**: Custom prompts and tone preferences per platform
- **💰 Web3 Incentives**: Token-based access with dynamic pricing
- **🔌 API-First Architecture**: Easy integration for apps and tools

---

## 🚀 Key Features

### 1️⃣ **Intelligent Content Generation**

- Transform single ideas into multiple platform-optimized versions
- Leverage viral hooks and trending patterns
- Custom tone, style, and audience targeting per platform
- Support for Twitter, LinkedIn, Instagram, and more

### 2️⃣ **Viral Content Intelligence**

- Real-time scraping of high-performing content
- Pattern analysis and hook extraction
- Category-based viral insights (tech, business, lifestyle, etc.)
- Continuous learning from social signals

### 3️⃣ **User Profile System**

- Platform-specific custom prompts
- Tone and style preferences
- Target audience configuration
- Persistent context across generations

### 4️⃣ **Dynamic Pricing Engine**

- Complexity-based cost calculation
- Token usage tracking
- Transparent pricing model
- Web3 payment integration

### 5️⃣ **Web3-Native Architecture**

- Privy authentication (wallet + social)
- Crypto payment support
- Decentralized identity
- Token-based access control

---

## 📱 Supported Platforms

<div align="center">

<table>
  <tr>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/x.svg" width="48" height="48" alt="X/Twitter" />
      <br><strong>X (Twitter)</strong>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/linkedin.svg" width="48" height="48" alt="LinkedIn" />
      <br><strong>LinkedIn</strong>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/instagram.svg" width="48" height="48" alt="Instagram" />
      <br><strong>Instagram</strong>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/facebook.svg" width="48" height="48" alt="Facebook" />
      <br><strong>Facebook</strong>
    </td>
    <td align="center" width="120">
      <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/tiktok.svg" width="48" height="48" alt="TikTok" />
      <br><strong>TikTok</strong>
      <br><sub>Coming Soon</sub>
    </td>
  </tr>
</table>

</div>

---

## 🏗️ Architecture

```mermaid
graph TD
    A[User / dApp] -->|API Request| B[Next.js API Routes]
    B -->|Auth| C[Privy Auth]
    B -->|Profile| D[PostgreSQL + Prisma]
    B -->|Viral Data| E[Scraping Services]
    B -->|Generation| F[AI Models]
    B -->|Payment| G[Web3 Payment]

    E -->|Twitter| E1[Apify]
    E -->|LinkedIn/IG| E2[PhantomBuster]

    F -->|Models| F1[OpenRouter]
    F -->|Models| F2[Google AI Studio]

    G -->|Crypto| G1[X402 Protocol]

    D -->|Store| H[(Database)]

    style A fill:#e1f5ff
    style B fill:#fff4e1
    style F fill:#e8f5e9
    style G fill:#f3e5f5
```

### Tech Stack

<div align="center">

#### Core Technologies

<table>
  <tr>
    <td align="center" width="140">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" width="48" height="48" alt="Next.js" />
      <br><strong>Next.js 16</strong>
      <br><sub>App Router</sub>
    </td>
    <td align="center" width="140">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="48" height="48" alt="TypeScript" />
      <br><strong>TypeScript</strong>
      <br><sub>5.0</sub>
    </td>
    <td align="center" width="140">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" width="48" height="48" alt="PostgreSQL" />
      <br><strong>PostgreSQL</strong>
      <br><sub>Database</sub>
    </td>
    <td align="center" width="140">
      <img src="https://www.prisma.io/images/favicon-32x32.png" width="48" height="48" alt="Prisma" />
      <br><strong>Prisma ORM</strong>
      <br><sub>Database Client</sub>
    </td>
    <td align="center" width="140">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" width="48" height="48" alt="Tailwind" />
      <br><strong>Tailwind CSS</strong>
      <br><sub>Styling</sub>
    </td>
  </tr>
</table>

#### Web3 & AI Stack

<table>
  <tr>
    <td align="center" width="140">
      <img src="https://docs.privy.io/img/logo.svg" width="48" height="48" alt="Privy" />
      <br><strong>Privy</strong>
      <br><sub>Web3 Auth</sub>
    </td>
    <td align="center" width="140">
      <img src="https://avatars.githubusercontent.com/u/115632236?s=200&v=4" width="48" height="48" alt="OpenRouter" />
      <br><strong>OpenRouter</strong>
      <br><sub>AI Models</sub>
    </td>
    <td align="center" width="140">
      <img src="https://www.gstatic.com/lamda/images/gemini_favicon_f069958c85030456e93de685481c559f160ea06b.png" width="48" height="48" alt="Google AI" />
      <br><strong>Google AI</strong>
      <br><sub>Gemini Models</sub>
    </td>
    <td align="center" width="140">
      <img src="https://apify.com/favicon.ico" width="48" height="48" alt="Apify" />
      <br><strong>Apify</strong>
      <br><sub>Twitter Scraping</sub>
    </td>
    <td align="center" width="140">
      <img src="https://phantombuster.com/favicon.ico" width="48" height="48" alt="PhantomBuster" />
      <br><strong>PhantomBuster</strong>
      <br><sub>Social Scraping</sub>
    </td>
  </tr>
</table>

</div>

---

### Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database
- API keys (see [Setup Guide](./GET_TOKEN_GUIDE.md))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/kikik27/aksara-protocol.git
cd aksara-protocol

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Edit .env with your API keys

# 4. Setup database
npx prisma generate
npx prisma migrate dev --name init

# 5. Run development server
npm run dev
```

🎉 Server running at `http://localhost:3000`

### Environment Variables

Create a `.env` file with:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/aksara"

# Authentication
PRIVY_APP_ID="your_privy_app_id"
PRIVY_APP_SECRET="your_privy_app_secret"

# AI Models
OPENROUTER_API_KEY="your_openrouter_key"
GOOGLE_AI_API_KEY="your_google_ai_key"

# Scraping Services
APIFY_API_TOKEN="your_apify_token"
PHANTOMBUSTER_API_KEY="your_phantombuster_key"

# Payment
X402_API_KEY="your_x402_key"
```

📖 **Detailed Setup**: [GET_TOKEN_GUIDE.md](./GET_TOKEN_GUIDE.md)

---

## 🔌 API Reference

### Quick Testing Options

#### 🎯 Postman (Recommended)

Import the complete collection for instant testing:

1. Import `postman_collection.json` and `postman_environment.json`
2. Select "Social Media AI - Local" environment
3. Set your `privy_access_token`
4. Start testing!

📘 **Guide**: [POSTMAN_GUIDE.md](./POSTMAN_GUIDE.md)

#### 💻 cURL Examples

```bash
# Set your token
export TOKEN="your_privy_token"
export API="http://localhost:3000/api"

# 1. Authenticate
curl -X POST "$API/auth/privy" \
  -H "Content-Type: application/json" \
  -d "{\"accessToken\":\"$TOKEN\"}"

# 2. Create a profile
curl -X POST "$API/profile" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "TWITTER",
    "customPrompt": "I create tech content for developers",
    "tone": "professional yet friendly",
    "targetAudience": "software engineers"
  }'

# 3. Generate content
curl -X POST "$API/content/generate" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "AI is revolutionizing software development",
    "platform": "TWITTER",
    "useViralHooks": true,
    "hookCategories": ["tech", "ai"]
  }'
```

📘 **More Examples**: [CURL_EXAMPLES.md](./CURL_EXAMPLES.md)  
📚 **Full API Docs**: [API_DOCS.md](./API_DOCS.md)

### Core Endpoints

| Endpoint                    | Method         | Description                       |
| --------------------------- | -------------- | --------------------------------- |
| `/api/auth/privy`           | POST           | Authenticate with Privy token     |
| `/api/profile`              | GET, POST, PUT | Manage user profiles per platform |
| `/api/viral-content/scrape` | POST           | Trigger viral content scraping    |
| `/api/viral-content/hooks`  | GET            | Retrieve viral hooks              |
| `/api/content/generate`     | POST           | Generate content options          |
| `/api/content/approve`      | POST           | Approve content & deduct coins    |
| `/api/payment/purchase`     | POST           | Purchase coins via Web3           |
| `/api/ai/models`            | GET            | List available AI models          |
| `/api/ai/generate-image`    | POST           | Generate images with AI           |

---

## 🎯 User Flow

```mermaid
sequenceDiagram
    actor User
    participant Auth as Privy Auth
    participant API as AKSARA API
    participant DB as Database
    participant AI as AI Models
    participant Scraper as Viral Scraper

    User->>Auth: Connect Wallet/Social
    Auth->>API: Verify Token
    API->>DB: Create/Update User (100 free coins)

    User->>API: Create Profile (custom prompts)
    API->>DB: Store Profile

    User->>API: Request Content Generation
    API->>Scraper: Fetch Viral Hooks
    API->>DB: Get User Profile
    API->>AI: Generate Content (user context + viral hooks)
    AI->>API: Return Options + Pricing
    API->>User: Show Options

    User->>API: Approve Content
    API->>DB: Deduct Coins
    API->>User: Deliver Final Content

    User->>API: Purchase More Coins
    API->>User: Web3 Payment Flow
```

---

## 💰 Dynamic Pricing Model

AKSARA uses intelligent, transparent pricing based on complexity:

### Formula

```
Total Cost = Base + (Complexity × Score) + (Context × Tokens/1000)
```

### Components

- **Base Cost**: 10 coins
- **Complexity Score** (1-10):
  - ✅ Using viral hooks: +2 points
  - ✅ Custom prompts: +3 points
  - ✅ Platform complexity: +1-3 points
  - ✅ Advanced features: +2 points
- **Complexity Multiplier**: 5 coins per point
- **Context Multiplier**: 2 coins per 1K tokens

### Examples

| Scenario              | Base | Complexity | Context        | **Total**    |
| --------------------- | ---- | ---------- | -------------- | ------------ |
| Simple tweet          | 10   | 5 (1×5)    | 2 (1K tokens)  | **17 coins** |
| Viral LinkedIn post   | 10   | 20 (4×5)   | 6 (3K tokens)  | **36 coins** |
| Custom multi-platform | 10   | 35 (7×5)   | 10 (5K tokens) | **55 coins** |

---

## 🗄️ Database Schema

```prisma
model User {
  id            String    @id @default(cuid())
  walletAddress String?   @unique
  email         String?   @unique
  coinBalance   Int       @default(100)
  profiles      UserProfile[]
  content       GeneratedContent[]
  transactions  Transaction[]
}

model UserProfile {
  id             String   @id @default(cuid())
  userId         String
  platform       Platform
  customPrompt   String?
  tone           String?
  style          String?
  targetAudience String?
  user           User     @relation(fields: [userId], references: [id])
}

model ViralContent {
  id          String   @id @default(cuid())
  platform    Platform
  content     String
  metrics     Json
  hooks       String[]
  categories  String[]
  scrapedAt   DateTime @default(now())
}

model GeneratedContent {
  id              String   @id @default(cuid())
  userId          String
  platform        Platform
  originalInput   String
  generatedOptions Json
  selectedOption  Int?
  coinCost        Int
  pricingDetails  Json
  approved        Boolean  @default(false())
  user            User     @relation(fields: [userId], references: [id])
}

model Transaction {
  id              String   @id @default(cuid())
  userId          String
  type            TransactionType
  amount          Int
  coinChange      Int
  paymentMethod   String?
  status          String
  user            User     @relation(fields: [userId], references: [id])
}
```

---

## 🛠️ Development

### Commands

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Format code
npm run format

# Database commands
npx prisma studio              # Visual database browser
npx prisma generate            # Regenerate Prisma client
npx prisma migrate dev         # Create new migration
npx prisma migrate deploy      # Apply migrations (production)
npx prisma db push             # Sync schema without migration
```

### Project Structure

```
aksara-protocol/
├── app/                    # Next.js app router
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication
│   │   ├── content/      # Content generation
│   │   ├── profile/      # User profiles
│   │   ├── viral-content/ # Viral scraping
│   │   └── payment/      # Web3 payments
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── providers.tsx     # Context providers
├── components/            # React components
│   ├── auth/            # Auth UI components
│   └── ui/              # Reusable UI components
├── lib/                  # Shared utilities
│   ├── services/        # External service integrations
│   ├── auth.ts          # Auth helpers
│   ├── db.ts            # Database client
│   └── validators.ts    # Input validation
├── prisma/              # Database
│   ├── schema.prisma    # Database schema
│   └── migrations/      # Migration history
├── store/               # State management
└── hooks/               # Custom React hooks
```

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

### Development Process

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
   - Follow TypeScript best practices
   - Add tests if applicable
   - Update documentation
4. **Commit with conventional commits**
   ```bash
   git commit -m "feat: add viral pattern analysis"
   git commit -m "fix: resolve pricing calculation bug"
   ```
5. **Push and create PR**
   ```bash
   git push origin feature/amazing-feature
   ```

### Contribution Ideas

- 🌐 Add support for new platforms (TikTok, Facebook, etc.)
- 🤖 Integrate additional AI models
- 📊 Improve viral pattern analysis algorithms
- 🎨 Build frontend dashboard
- 📱 Create mobile SDK
- 🔧 Optimize performance and caching
- 📝 Improve documentation and examples

### Code Standards

- Use TypeScript strict mode
- Follow existing code style
- Write meaningful commit messages
- Add JSDoc comments for functions
- Keep PRs focused and atomic

---

## 🎓 Learning Resources

- **[API Documentation](./API_DOCS.md)**: Complete API reference
- **[Quick Start Guide](./QUICK_START.md)**: Get up and running fast
- **[Postman Guide](./POSTMAN_GUIDE.md)**: API testing walkthrough
- **[Token Setup Guide](./GET_TOKEN_GUIDE.md)**: Configure API keys
- **[Testing Summary](./TESTING_SUMMARY.md)**: Test results and coverage

---

## 🚦 Roadmap

### Phase 1: Core Protocol ✅

- [x] Multi-platform content generation
- [x] Viral content scraping
- [x] User profile system
- [x] Dynamic pricing engine
- [x] Web3 authentication

### Phase 2: Intelligence Layer 🚧

- [ ] Advanced viral pattern ML models
- [ ] Real-time trend analysis
- [ ] A/B testing framework
- [ ] Performance analytics
- [ ] Content scheduling

### Phase 3: Ecosystem 🔮

- [ ] Developer SDK (JS/Python/Go)
- [ ] Frontend dashboard
- [ ] Mobile applications
- [ ] Browser extensions
- [ ] Zapier/Make integrations

### Phase 4: Decentralization 🌐

- [ ] DAO governance
- [ ] Token economics
- [ ] Decentralized storage
- [ ] Federated scraping network
- [ ] On-chain analytics

---

## 📄 License

```
MIT License

Copyright (c) 2026 AKSARA Protocol

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Privy](https://privy.io/) for Web3 auth
- AI models via [OpenRouter](https://openrouter.ai/)
- Scraping by [Apify](https://apify.com/) & [PhantomBuster](https://phantombuster.com/)

---

## 📞 Support & Community

- 🐛 **Issues**: [GitHub Issues](https://github.com/kikik27/aksara-protocol/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/kikik27/aksara-protocol/discussions)
- 📧 **Email**: support@aksara-protocol.io
- 🐦 **Twitter**: [@AksaraProtocol](https://twitter.com/AksaraProtocol)

---

<div align="center">

**Built with ❤️ for the Web3 creator economy**

⭐ Star us on GitHub — it helps!

[Documentation](./API_DOCS.md) • [Quick Start](#-quick-start) • [Contributing](#-contributing) • [Roadmap](#-roadmap)

</div>
