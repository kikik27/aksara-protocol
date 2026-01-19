# 🎉 Complete API Testing Setup - Summary

## ✅ What Has Been Created

Saya telah membuat **complete testing suite** untuk API Anda tanpa perlu frontend!

### 📦 Files Created (9 files)

1. **`postman_collection.json`** - Postman collection dengan 30+ requests
2. **`postman_environment.json`** - Environment variables untuk Postman
3. **`POSTMAN_GUIDE.md`** - Detailed Postman setup guide
4. **`CURL_EXAMPLES.md`** - Complete cURL reference
5. **`GET_TOKEN_GUIDE.md`** - 5 methods untuk get Privy token
6. **`QUICK_START.md`** - Quick start guide (5 minutes)
7. **`app/api/auth/mock/route.ts`** - Mock auth endpoint (development only)
8. **`lib/auth.ts`** - Updated dengan mock token support
9. **`public/test-auth.html`** - Simple test page untuk Privy auth

---

## 🚀 Quick Start (Choose One Method)

### Method 1: Mock Authentication (Fastest - 2 minutes)

**⚠️ Development only - No real Privy needed!**

#### Windows PowerShell:
```powershell
# 1. Create mock user & get token
$response = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/mock" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"email":"test@example.com","coinBalance":1000}'

# 2. Save token
$token = $response.token
Write-Host "Token: $token"

# 3. Test API
$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

# Get profiles
Invoke-RestMethod -Uri "http://localhost:3000/api/profile" `
  -Method Get `
  -Headers $headers

# Generate content
$body = @{
    inputText = "AI is amazing"
    platform = "TWITTER"
    useViralHooks = $true
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/content/generate" `
  -Method Post `
  -Headers $headers `
  -Body $body
```

#### Git Bash / Linux / macOS:
```bash
# 1. Create mock user & get token
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/mock \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","coinBalance":1000}' | jq -r '.token')

echo "Token: $TOKEN"

# 2. Test API
curl http://localhost:3000/api/profile \
  -H "Authorization: Bearer $TOKEN"

# 3. Generate content
curl -X POST http://localhost:3000/api/content/generate \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "AI is amazing",
    "platform": "TWITTER",
    "useViralHooks": true
  }'
```

---

### Method 2: Postman (Recommended for Testing)

#### Step 1: Import Collection
1. Open Postman
2. Click **Import**
3. Drag & drop:
   - `postman_collection.json`
   - `postman_environment.json`

#### Step 2: Get Mock Token (PowerShell)
```powershell
$response = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/mock" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"email":"postman@test.com","coinBalance":5000}'

Write-Host "Token: $($response.token)"
# Copy the token
```

#### Step 3: Set Token in Postman
1. Select environment: **"Social Media AI - Local"**
2. Click eye icon (👁️)
3. Edit `privy_access_token`
4. Paste token
5. Save

#### Step 4: Test!
Run requests in order:
1. `2. Profile Management → Get All Profiles`
2. `2. Profile Management → Create Profile - Twitter`
3. `4. Content Generation → Generate Content - With Viral Hooks`
4. `4. Content Generation → Approve Content`

---

## 📋 Database Setup

### Current Configuration

Based on your `.env`:
```
DATABASE_URL="postgresql://postgres:@localhost:5432/sosmed_assist?schema=public"
```

**Note**: Default PostgreSQL user (`postgres`) with no password.

### Setup Database

```bash
# 1. Create database (if not exists)
# Connect to PostgreSQL:
psql -U postgres

# In psql:
CREATE DATABASE sosmed_assist;
\q

# 2. Run migrations
npx prisma migrate dev --name init

# 3. Generate Prisma client
npx prisma generate

# 4. (Optional) View database
npx prisma studio
# Opens http://localhost:5555
```

---

## 🎯 Testing Scenarios

### Scenario 1: Complete Content Generation Flow

**PowerShell:**
```powershell
# Get token
$response = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/mock" `
  -Method Post -ContentType "application/json" `
  -Body '{"email":"flow@test.com","coinBalance":1000}'

$token = $response.token
$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

# 1. Create profile
$profile = @{
    platform = "TWITTER"
    customPrompt = "Write casual engaging content"
    tone = "casual"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/profile" `
  -Method Post -Headers $headers -Body $profile

# 2. Generate content
$content = @{
    inputText = "AI is transforming everything"
    platform = "TWITTER"
    useViralHooks = $true
} | ConvertTo-Json

$generated = Invoke-RestMethod -Uri "http://localhost:3000/api/content/generate" `
  -Method Post -Headers $headers -Body $content

Write-Host "Generated options:"
$generated.options

# 3. Approve content
$approve = @{
    contentId = $generated.contentId
    selectedOptionIndex = 0
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/content/approve" `
  -Method Post -Headers $headers -Body $approve
```

### Scenario 2: Test Different User Balances

```powershell
# Rich user
$rich = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/mock" `
  -Method Post -ContentType "application/json" `
  -Body '{"email":"rich@test.com","coinBalance":10000}'

# Poor user
$poor = Invoke-RestMethod -Uri "http://localhost:3000/api/auth/mock" `
  -Method Post -ContentType "application/json" `
  -Body '{"email":"poor@test.com","coinBalance":10}'

Write-Host "Rich token: $($rich.token)"
Write-Host "Poor token: $($poor.token)"

# Test with poor user (should fail - insufficient coins)
$headers = @{
    "Authorization" = "Bearer $($poor.token)"
    "Content-Type" = "application/json"
}

$expensive = @{
    inputText = "Generate expensive content"
    platform = "LINKEDIN"
    useViralHooks = $true
    model = "anthropic/claude-3.5-sonnet"
} | ConvertTo-Json

try {
    Invoke-RestMethod -Uri "http://localhost:3000/api/content/generate" `
      -Method Post -Headers $headers -Body $expensive
} catch {
    Write-Host "Expected error: Insufficient coins"
    $_.Exception.Response
}
```

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| **QUICK_START.md** | ⚡ Start testing in 5 minutes |
| **POSTMAN_GUIDE.md** | 📦 Complete Postman setup |
| **CURL_EXAMPLES.md** | 🔧 All endpoints in cURL |
| **GET_TOKEN_GUIDE.md** | 🔐 5 ways to get Privy token |
| **API_DOCS.md** | 📖 Full API reference |
| **README.md** | 📋 Project overview |

---

## 🔧 Environment Variables

Make sure your `.env` has:

```bash
# Database
DATABASE_URL="postgresql://postgres:@localhost:5432/sosmed_assist?schema=public"

# Privy (optional for mock auth)
PRIVY_APP_ID="your_app_id"
PRIVY_APP_SECRET="your_app_secret"

# OpenRouter / AI
OPENROUTER_API_KEY="your_key"

# Apify (for viral content scraping)
APIFY_API_TOKEN="your_token"

# X402 (for Web3 payments)
X402_FACILITATOR_URL="https://facilitator.x402.com"
X402_RECEIVING_WALLET="0xYourWalletAddress"
X402_BASE_SEPOLIA_RPC_URL="https://sepolia.base.org"
```

---

## ⚠️ Important Notes

### Mock Authentication

- ✅ **Works in development** (`NODE_ENV=development`)
- ❌ **Disabled in production** (returns 403)
- 🔒 **Remove before deploying!**

### Token Format

- **Real Privy**: `eyJhbGciOiJSUzI1NiIs...` (JWT)
- **Mock**: `mock_userId_timestamp` (e.g., `mock_cm5abc123_1737280000`)

### Coin Costs

- Content generation: ~10-50 coins (depends on complexity)
- Image generation: 50 coins (fixed)
- Default mock user: 1000 coins

---

## 🐛 Troubleshooting

### Server not running

```bash
# Check if running
curl http://localhost:3000/api/ai/models

# If not, start server
npm run dev
```

### Database connection error

```bash
# Check PostgreSQL running
# Windows: Check Services
# macOS: brew services list
# Linux: sudo systemctl status postgresql

# Run migrations
npx prisma migrate dev

# Generate client
npx prisma generate
```

### Mock auth returns 403

```bash
# Check NODE_ENV
echo $env:NODE_ENV  # PowerShell
echo $NODE_ENV      # Bash

# Should be "development"
# If not, set it:
$env:NODE_ENV="development"  # PowerShell
export NODE_ENV=development  # Bash
```

### cURL syntax errors (Windows)

Use **PowerShell** instead of cmd.exe:
```powershell
# PowerShell (recommended)
Invoke-RestMethod -Uri "http://localhost:3000/api/auth/mock" `
  -Method Post -ContentType "application/json" `
  -Body '{"email":"test@example.com"}'

# Or use Git Bash / WSL
```

---

## 🎉 You're All Set!

### What You Have Now:

✅ **Mock authentication** - No Privy needed for testing  
✅ **Postman collection** - 30+ pre-configured requests  
✅ **Complete documentation** - 6 guide files  
✅ **Test scenarios** - Ready-to-run examples  
✅ **Development tools** - Mock users, tokens, etc.

### Next Steps:

1. **Start server**: `npm run dev`
2. **Get mock token**: Run PowerShell command above
3. **Import Postman**: Load collection & environment
4. **Start testing**: Run requests!

### Need Help?

- 📖 Read **QUICK_START.md** for fastest setup
- 📦 Read **POSTMAN_GUIDE.md** for Postman details
- 🔧 Read **CURL_EXAMPLES.md** for cURL reference
- 🔐 Read **GET_TOKEN_GUIDE.md** for real Privy tokens

---

## 📞 Support

If you encounter issues:

1. Check server logs: `npm run dev` output
2. Verify database: `npx prisma studio`
3. Check environment: `.env` file
4. Review docs: Guides above

**Happy Testing!** 🚀
