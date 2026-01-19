# 🚀 Quick Start - API Testing (No Frontend Required!)

Panduan cepat untuk mulai testing API tanpa perlu frontend.

## ⚡ Fastest Method: Mock Authentication (5 minutes)

### Step 1: Start Server

```bash
npm run dev
```

Server running di `http://localhost:3000`

### Step 2: Create Mock User & Get Token

**Option A: Using cURL**

```bash
curl -X POST http://localhost:3000/api/auth/mock \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "walletAddress": "0x1234567890123456789012345678901234567890",
    "coinBalance": 1000
  }'
```

**Option B: Using PowerShell (Windows)**

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/auth/mock" `
  -Method Post `
  -ContentType "application/json" `
  -Body '{"email":"test@example.com","coinBalance":1000}'
```

**Response:**
```json
{
  "success": true,
  "token": "mock_cm5abc123_1234567890",
  "user": {
    "id": "cm5abc123...",
    "walletAddress": "0x1234...",
    "email": "test@example.com",
    "coinBalance": "1000"
  },
  "note": "⚠️ This is a MOCK token for development testing only",
  "usage": {
    "postman": "Set this token as privy_access_token in your environment",
    "curl": "export PRIVY_TOKEN=\"mock_cm5abc123_1234567890\""
  }
}
```

### Step 3: Copy Token

Copy the `token` value from response:
```
mock_cm5abc123_1234567890
```

### Step 4: Test API

**Using cURL:**

```bash
# Set token
export PRIVY_TOKEN="mock_cm5abc123_1234567890"

# Test: Get profiles
curl http://localhost:3000/api/profile \
  -H "Authorization: Bearer $PRIVY_TOKEN"

# Test: Generate content
curl -X POST http://localhost:3000/api/content/generate \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "AI is transforming everything",
    "platform": "TWITTER",
    "useViralHooks": true
  }'
```

**Using Postman:**

1. Import `postman_collection.json`
2. Import `postman_environment.json`
3. Select environment "Social Media AI - Local"
4. Edit `privy_access_token` → Paste mock token
5. Run any request!

---

## 📦 Postman Setup (Recommended)

### 1. Import Collection

1. Open Postman
2. Click **Import** (top left)
3. Drag & drop files:
   - `postman_collection.json`
   - `postman_environment.json`
4. Click **Import**

### 2. Get Mock Token

Run this in terminal:

```bash
curl -X POST http://localhost:3000/api/auth/mock \
  -H "Content-Type: application/json" \
  -d '{"email":"postman@test.com","coinBalance":5000}' \
  | jq -r '.token'
```

Copy the token output.

### 3. Set Token in Postman

1. Select environment: **"Social Media AI - Local"** (top right dropdown)
2. Click eye icon (👁️) next to environment
3. Click **Edit**
4. Find `privy_access_token`
5. Paste token in **CURRENT VALUE**
6. Click **Save**

### 4. Start Testing!

Try these requests in order:

1. **8. Error Examples → 401 - Unauthorized**
   - Should fail (no auth)
   
2. **2. Profile Management → Get All Profiles**
   - Should succeed (with mock token)
   
3. **2. Profile Management → Create Profile - Twitter**
   - Creates Twitter profile
   
4. **4. Content Generation → Generate Content - With Viral Hooks**
   - Generates content
   - Auto-saves `content_id`
   
5. **4. Content Generation → Approve Content**
   - Uses saved `content_id`
   - Deducts coins

---

## 🎯 Testing Scenarios

### Scenario 1: Basic Flow (5 min)

```bash
# 1. Get token
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/mock \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}' | jq -r '.token')

echo "Token: $TOKEN"

# 2. Create profile
curl -X POST http://localhost:3000/api/profile \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "TWITTER",
    "customPrompt": "Write casual engaging content",
    "tone": "casual"
  }'

# 3. Generate content
CONTENT=$(curl -s -X POST http://localhost:3000/api/content/generate \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "AI is amazing",
    "platform": "TWITTER",
    "useViralHooks": true
  }')

echo "$CONTENT" | jq

# 4. Extract content ID
CONTENT_ID=$(echo "$CONTENT" | jq -r '.contentId')

# 5. Approve content
curl -X POST http://localhost:3000/api/content/approve \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"contentId\":\"$CONTENT_ID\",\"selectedOptionIndex\":0}"
```

### Scenario 2: Test Different Users

```bash
# Rich user (high balance)
RICH_TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/mock \
  -d '{"email":"rich@test.com","coinBalance":10000}' \
  -H "Content-Type: application/json" | jq -r '.token')

# Poor user (low balance)
POOR_TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/mock \
  -d '{"email":"poor@test.com","coinBalance":10}' \
  -H "Content-Type: application/json" | jq -r '.token')

# Test with poor user (should fail - insufficient coins)
curl -X POST http://localhost:3000/api/content/generate \
  -H "Authorization: Bearer $POOR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "Generate expensive content",
    "platform": "LINKEDIN",
    "useViralHooks": true,
    "model": "anthropic/claude-3.5-sonnet"
  }'
```

### Scenario 3: Image Generation

```bash
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/mock \
  -d '{"email":"image@test.com","coinBalance":500}' \
  -H "Content-Type: application/json" | jq -r '.token')

curl -X POST http://localhost:3000/api/ai/generate-image \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "A futuristic cityscape at sunset",
    "model": "black-forest-labs/flux-schnell"
  }'
```

---

## 🔍 Verify Setup

### Check Server Running

```bash
curl http://localhost:3000/api/ai/models
```

Should return list of available models (no auth required).

### Check Mock Auth Working

```bash
curl -X POST http://localhost:3000/api/auth/mock \
  -H "Content-Type: application/json" \
  -d '{"email":"verify@test.com"}'
```

Should return token and user object.

### Check Database

```bash
npx prisma studio
```

Open `http://localhost:5555` to view database.
You should see test users created.

---

## 💡 Pro Tips

### 1. Create Multiple Test Users

```bash
# User for content testing
curl -X POST http://localhost:3000/api/auth/mock \
  -d '{"email":"content@test.com","coinBalance":1000}' \
  -H "Content-Type: application/json"

# User for image testing
curl -X POST http://localhost:3000/api/auth/mock \
  -d '{"email":"image@test.com","coinBalance":500}' \
  -H "Content-Type: application/json"

# User for payment testing
curl -X POST http://localhost:3000/api/auth/mock \
  -d '{"email":"payment@test.com","coinBalance":50}' \
  -H "Content-Type: application/json"
```

### 2. Save Tokens to File

```bash
# Save token
curl -s -X POST http://localhost:3000/api/auth/mock \
  -d '{"email":"main@test.com"}' \
  -H "Content-Type: application/json" | jq -r '.token' > .test-token

# Use token
export PRIVY_TOKEN=$(cat .test-token)

# Test
curl http://localhost:3000/api/profile \
  -H "Authorization: Bearer $PRIVY_TOKEN"
```

### 3. List All Mock Users

```bash
curl http://localhost:3000/api/auth/mock
```

Returns list of all test users with their tokens.

### 4. Pretty Print Responses

```bash
# Install jq (if not installed)
# macOS: brew install jq
# Ubuntu: sudo apt-get install jq
# Windows: choco install jq

# Use with curl
curl http://localhost:3000/api/profile \
  -H "Authorization: Bearer $TOKEN" | jq
```

---

## ⚠️ Important Notes

### Development Only

Mock authentication **ONLY works in development**:
- `NODE_ENV=development` required
- Returns 403 in production
- **Remove before deploying!**

### Token Format

Mock tokens have format: `mock_userId_timestamp`
- Example: `mock_cm5abc123_1737280000000`
- Never expires (unlike real Privy tokens)
- Only valid for user in database

### Coin Balance

Default: 1000 coins per user
- Customize with `coinBalance` parameter
- Content generation: ~10-50 coins
- Image generation: 50 coins

---

## 🐛 Troubleshooting

### "Mock authentication is only available in development mode"

**Solution**: Check `NODE_ENV`:
```bash
echo $NODE_ENV  # Should be "development"
```

### "Invalid or expired token"

**Solution**: 
1. Check token format starts with `mock_`
2. Verify user exists in database
3. Create new mock user

### "User not found"

**Solution**: Token valid but user deleted from DB
```bash
# Create new user
curl -X POST http://localhost:3000/api/auth/mock \
  -d '{"email":"new@test.com"}' \
  -H "Content-Type: application/json"
```

### Database connection error

**Solution**:
```bash
# Check DATABASE_URL in .env
cat .env | grep DATABASE_URL

# Run migrations
npx prisma migrate dev

# Generate client
npx prisma generate
```

---

## 📚 Next Steps

1. ✅ **Get mock token** (you're here!)
2. 📦 **Import Postman collection** → [POSTMAN_GUIDE.md](./POSTMAN_GUIDE.md)
3. 🔧 **Try cURL examples** → [CURL_EXAMPLES.md](./CURL_EXAMPLES.md)
4. 📖 **Read full API docs** → [API_DOCS.md](./API_DOCS.md)
5. 🔐 **Get real Privy token** → [GET_TOKEN_GUIDE.md](./GET_TOKEN_GUIDE.md)

---

## 🎉 You're Ready!

Sekarang Anda punya:
- ✅ Mock token untuk testing
- ✅ Test user dengan coins
- ✅ API berjalan di localhost
- ✅ Postman collection ready

**Start testing your API!** 🚀
