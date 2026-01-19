# cURL Examples - Quick API Testing

Quick reference untuk test API menggunakan cURL (tanpa Postman).

## Setup

Export token sebagai environment variable:
```bash
export PRIVY_TOKEN="your_privy_access_token_here"
export BASE_URL="http://localhost:3000/api"
```

Windows (PowerShell):
```powershell
$env:PRIVY_TOKEN="your_privy_access_token_here"
$env:BASE_URL="http://localhost:3000/api"
```

---

## 1. Authentication

### Login with Privy
```bash
curl -X POST "$BASE_URL/auth/privy" \
  -H "Content-Type: application/json" \
  -d "{\"accessToken\":\"$PRIVY_TOKEN\"}"
```

---

## 2. Profile Management

### Get All Profiles
```bash
curl -X GET "$BASE_URL/profile" \
  -H "Authorization: Bearer $PRIVY_TOKEN"
```

### Create Twitter Profile
```bash
curl -X POST "$BASE_URL/profile" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "TWITTER",
    "customPrompt": "Write in casual tone with emojis",
    "tone": "casual",
    "style": "engaging",
    "targetAudience": "Tech enthusiasts aged 25-35"
  }'
```

### Create LinkedIn Profile
```bash
curl -X POST "$BASE_URL/profile" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "LINKEDIN",
    "customPrompt": "Write professional content focused on career growth",
    "tone": "professional",
    "style": "informative",
    "targetAudience": "Business professionals"
  }'
```

### Update Profile
```bash
curl -X PUT "$BASE_URL/profile" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "TWITTER",
    "customPrompt": "Updated: Write viral tweets with hooks",
    "tone": "casual"
  }'
```

---

## 3. AI Models

### Get Available Models
```bash
curl -X GET "$BASE_URL/ai/models" \
  -H "Authorization: Bearer $PRIVY_TOKEN"
```

---

## 4. Content Generation

### Generate Basic Content
```bash
curl -X POST "$BASE_URL/content/generate" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "I just learned about Next.js 15 AI features",
    "platform": "TWITTER",
    "useViralHooks": false
  }'
```

### Generate Content with Viral Hooks
```bash
curl -X POST "$BASE_URL/content/generate" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "AI is transforming web development",
    "platform": "TWITTER",
    "useViralHooks": true,
    "hookCategories": ["ai", "tech", "webdev"]
  }'
```

### Generate with Custom Model
```bash
curl -X POST "$BASE_URL/content/generate" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "Building a SaaS product with AI",
    "platform": "LINKEDIN",
    "useViralHooks": true,
    "model": "anthropic/claude-3.5-sonnet"
  }'
```

### Approve Content
```bash
# Replace CONTENT_ID with actual ID from generate response
curl -X POST "$BASE_URL/content/approve" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "contentId": "CONTENT_ID",
    "selectedOptionIndex": 0
  }'
```

---

## 5. Image Generation

### Generate Image (Fast)
```bash
curl -X POST "$BASE_URL/ai/generate-image" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "A futuristic cityscape with flying cars at sunset",
    "model": "black-forest-labs/flux-schnell"
  }'
```

### Generate Image (Quality)
```bash
curl -X POST "$BASE_URL/ai/generate-image" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Professional headshot in modern office",
    "model": "black-forest-labs/flux-pro"
  }'
```

---

## 6. Viral Content

### Scrape Viral Content
```bash
curl -X POST "$BASE_URL/viral-content/scrape" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "TWITTER",
    "keywords": ["ai", "tech", "startup"],
    "limit": 10
  }'
```

### Get Viral Hooks (Twitter AI)
```bash
curl -X GET "$BASE_URL/viral-content/hooks?platform=TWITTER&keywords=ai,tech&limit=5" \
  -H "Authorization: Bearer $PRIVY_TOKEN"
```

### Get Viral Hooks (LinkedIn Business)
```bash
curl -X GET "$BASE_URL/viral-content/hooks?platform=LINKEDIN&keywords=business,startup&limit=10" \
  -H "Authorization: Bearer $PRIVY_TOKEN"
```

---

## 7. Payment

### Purchase Coins
```bash
curl -X POST "$BASE_URL/payment/purchase" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 100,
    "paymentMethod": "CRYPTO"
  }'
```

---

## Complete Flow Example

### Full Content Generation Flow
```bash
#!/bin/bash

# 1. Login
echo "=== Login ==="
curl -X POST "$BASE_URL/auth/privy" \
  -H "Content-Type: application/json" \
  -d "{\"accessToken\":\"$PRIVY_TOKEN\"}"

echo -e "\n\n=== Create Profile ==="
# 2. Create Profile
curl -X POST "$BASE_URL/profile" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "platform": "TWITTER",
    "customPrompt": "Write casual engaging content",
    "tone": "casual"
  }'

echo -e "\n\n=== Generate Content ==="
# 3. Generate Content
RESPONSE=$(curl -s -X POST "$BASE_URL/content/generate" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "AI is amazing",
    "platform": "TWITTER",
    "useViralHooks": true
  }')

echo $RESPONSE

# Extract content ID (requires jq)
CONTENT_ID=$(echo $RESPONSE | jq -r '.contentId')
echo -e "\n\nContent ID: $CONTENT_ID"

echo -e "\n\n=== Approve Content ==="
# 4. Approve Content
curl -X POST "$BASE_URL/content/approve" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"contentId\": \"$CONTENT_ID\",
    \"selectedOptionIndex\": 0
  }"
```

---

## Pretty Print with jq

Install jq untuk format JSON yang lebih readable:
```bash
# macOS
brew install jq

# Ubuntu/Debian
sudo apt-get install jq

# Windows (via Chocolatey)
choco install jq
```

Usage:
```bash
curl -X GET "$BASE_URL/profile" \
  -H "Authorization: Bearer $PRIVY_TOKEN" | jq
```

---

## Save Response to File

```bash
# Save response
curl -X POST "$BASE_URL/content/generate" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "Test content",
    "platform": "TWITTER"
  }' > response.json

# View with jq
cat response.json | jq

# Extract specific field
cat response.json | jq '.contentId'
```

---

## Error Testing

### Test 401 Unauthorized
```bash
curl -X GET "$BASE_URL/profile"
# No Authorization header - should return 401
```

### Test 402 Insufficient Coins
```bash
# Use expensive model to trigger insufficient coins
curl -X POST "$BASE_URL/content/generate" \
  -H "Authorization: Bearer $PRIVY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "inputText": "Generate expensive content",
    "platform": "LINKEDIN",
    "useViralHooks": true,
    "model": "openai/gpt-4-turbo"
  }'
```

---

## Debugging

### Verbose Output
```bash
curl -v -X POST "$BASE_URL/auth/privy" \
  -H "Content-Type: application/json" \
  -d "{\"accessToken\":\"$PRIVY_TOKEN\"}"
```

### Show Headers Only
```bash
curl -I -X GET "$BASE_URL/profile" \
  -H "Authorization: Bearer $PRIVY_TOKEN"
```

### Timing Information
```bash
curl -w "\nTime: %{time_total}s\n" \
  -X GET "$BASE_URL/ai/models" \
  -H "Authorization: Bearer $PRIVY_TOKEN"
```

---

## Windows PowerShell Examples

### Generate Content (PowerShell)
```powershell
$headers = @{
    "Authorization" = "Bearer $env:PRIVY_TOKEN"
    "Content-Type" = "application/json"
}

$body = @{
    inputText = "AI is transforming everything"
    platform = "TWITTER"
    useViralHooks = $true
} | ConvertTo-Json

Invoke-RestMethod -Uri "$env:BASE_URL/content/generate" `
    -Method Post `
    -Headers $headers `
    -Body $body
```

### Get Profiles (PowerShell)
```powershell
$headers = @{
    "Authorization" = "Bearer $env:PRIVY_TOKEN"
}

Invoke-RestMethod -Uri "$env:BASE_URL/profile" `
    -Method Get `
    -Headers $headers
```
