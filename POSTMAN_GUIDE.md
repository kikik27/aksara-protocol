# Postman Collection - Social Media AI Optimization API

## 📦 Files

- **`postman_collection.json`** - Complete API collection with all endpoints
- **`postman_environment.json`** - Environment variables for local development

## 🚀 Quick Start

### 1. Import ke Postman

1. Buka Postman
2. Click **Import** button (top left)
3. Drag & drop atau pilih kedua file:
   - `postman_collection.json`
   - `postman_environment.json`
4. Click **Import**

### 2. Setup Environment

1. Pilih environment **"Social Media AI - Local"** dari dropdown (top right)
2. Click eye icon (👁️) untuk melihat variables
3. Edit `privy_access_token`:
   - Dapatkan token dari Privy dashboard atau client app
   - Paste token ke field `CURRENT VALUE`
   - Click **Save**

### 3. Test API

Urutan testing yang disarankan:

#### Step 1: Authentication
```
1. Authentication → Login with Privy
```
- Akan auto-save `user_id` ke environment variables
- Verify response: user object dengan coinBalance

#### Step 2: Create Profile
```
2. Profile Management → Create Profile - Twitter
```
- Buat profile untuk platform Twitter
- Atau gunakan "Create Profile - LinkedIn" untuk LinkedIn

#### Step 3: Get Available Models
```
3. AI Models → Get Available Models
```
- Lihat daftar model yang tersedia
- Pilih model untuk content generation

#### Step 4: Generate Content
```
4. Content Generation → Generate Content - With Viral Hooks
```
- Akan auto-save `content_id` ke environment variables
- Check response: options, pricing, viralHooks

#### Step 5: Approve Content
```
4. Content Generation → Approve Content
```
- Menggunakan `content_id` dari step sebelumnya
- Coins akan dideduct dari balance

## 📋 Collection Structure

### 1. Authentication
- **Login with Privy** - Authenticate dan dapatkan user data

### 2. Profile Management
- **Get All Profiles** - List semua profiles
- **Create Profile - Twitter** - Buat Twitter profile
- **Create Profile - LinkedIn** - Buat LinkedIn profile
- **Update Profile** - Update existing profile

### 3. AI Models
- **Get Available Models** - List available AI models

### 4. Content Generation
- **Generate Content - Basic** - Generate tanpa viral hooks
- **Generate Content - With Viral Hooks** - Generate dengan viral hooks
- **Generate Content - Custom Model** - Generate dengan model tertentu
- **Approve Content** - Approve dan deduct coins

### 5. Image Generation
- **Generate Image - Fast** - Generate dengan Flux Schnell
- **Generate Image - Quality** - Generate dengan Flux Pro

### 6. Viral Content
- **Scrape Viral Content** - Scrape viral tweets
- **Get Viral Hooks - Twitter AI** - Get hooks untuk AI/tech
- **Get Viral Hooks - LinkedIn Business** - Get hooks untuk business

### 7. Payment
- **Purchase Coins** - Beli coins via Web3
- **Payment Webhook** - Webhook endpoint (internal)

### 8. Error Examples
- **401 - Unauthorized** - Test error tanpa auth
- **402 - Insufficient Coins** - Test error insufficient balance

## 🔧 Environment Variables

| Variable | Description | Auto-filled |
|----------|-------------|-------------|
| `base_url` | API base URL | ✅ |
| `privy_access_token` | Privy auth token | ❌ Manual |
| `user_id` | Current user ID | ✅ Auto (login) |
| `content_id` | Last generated content ID | ✅ Auto (generate) |

## 🎯 Testing Scenarios

### Scenario 1: Basic Content Generation Flow
```
1. Login with Privy
2. Create Profile - Twitter
3. Generate Content - Basic
4. Approve Content
```

### Scenario 2: Viral Content with Hooks
```
1. Login with Privy
2. Scrape Viral Content
3. Get Viral Hooks - Twitter AI
4. Generate Content - With Viral Hooks
5. Approve Content
```

### Scenario 3: Image Generation
```
1. Login with Privy
2. Generate Image - Fast
3. Check new balance
```

### Scenario 4: Multi-Platform Content
```
1. Login with Privy
2. Create Profile - Twitter
3. Create Profile - LinkedIn
4. Generate Content (Twitter)
5. Generate Content (LinkedIn)
```

## 💡 Tips

### 1. Auto-Save Variables
Collection sudah dilengkapi dengan **Test Scripts** yang otomatis save:
- `user_id` setelah login
- `content_id` setelah generate content

### 2. Check Console
Buka Postman Console (View → Show Postman Console) untuk melihat:
- Saved variables
- Coin costs
- Viral hooks

### 3. Monitor Coin Balance
Setiap response dari content/image generation akan menampilkan:
- `coinCost` - Berapa coins yang digunakan
- `newBalance` - Balance setelah deduction

### 4. Rate Limits
Perhatikan rate limits:
- Content generation: 50 requests/day
- Viral scraping: 10 requests/hour

## 🐛 Troubleshooting

### Error 401 - Unauthorized
**Problem**: Token tidak valid atau expired
**Solution**: 
1. Dapatkan token baru dari Privy
2. Update `privy_access_token` di environment
3. Re-run "Login with Privy"

### Error 402 - Insufficient Coins
**Problem**: Coin balance tidak cukup
**Solution**:
1. Check balance di response
2. Gunakan model yang lebih murah (fast vs advanced)
3. Atau purchase coins via "Purchase Coins" endpoint

### Error 500 - Internal Server Error
**Problem**: Server error atau missing env variables
**Solution**:
1. Check server logs: `npm run dev`
2. Verify `.env` file sudah lengkap
3. Check API keys (OpenRouter, Apify, etc.)

### Content ID Not Saved
**Problem**: `content_id` variable kosong
**Solution**:
1. Check Test Scripts enabled di Postman settings
2. Manually copy `contentId` from response
3. Paste ke environment variable

## 📝 Notes

### Authentication
- Collection menggunakan **Bearer Token** authentication
- Token diambil dari `{{privy_access_token}}` variable
- Semua endpoints (kecuali `/auth/privy`) require authentication

### Pricing
Content generation pricing formula:
```
coinCost = baseCost + (complexityMultiplier × complexityScore) + (contextMultiplier × tokenCount / 1000)

Default:
- baseCost: 10 coins
- complexityMultiplier: 5 coins/point
- contextMultiplier: 2 coins/1000 tokens
```

Image generation:
- Fixed cost: **50 coins** per image

### X402 Payment
Untuk test X402 payment:
1. Setup wallet dengan Base Sepolia testnet
2. Get test ETH dari faucet
3. Call "Purchase Coins" endpoint
4. Complete payment via returned `paymentUrl`

## 🔗 Related Files

- **API Documentation**: `API_DOCS.md`
- **Environment Variables**: `.env.example`
- **Server Code**: `app/api/*/route.ts`

## 📞 Support

Jika ada masalah:
1. Check server running: `npm run dev`
2. Check logs di terminal
3. Verify environment variables di `.env`
4. Check Postman Console untuk detailed errors
