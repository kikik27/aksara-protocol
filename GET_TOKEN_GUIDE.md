# How to Get Privy Access Token (Without Frontend)

Ada beberapa cara untuk mendapatkan `privy_access_token` untuk testing API tanpa frontend lengkap.

## 🎯 Method 1: Privy Dashboard (Easiest)

### Step-by-Step:

1. **Login ke Privy Dashboard**
   - Go to: https://dashboard.privy.io
   - Login dengan akun Anda

2. **Buat atau Pilih App**
   - Jika belum ada, create new app
   - Copy **App ID** (format: `clxxxxxxxxxxxxxxxxxxxxx`)

3. **Get Test Token via Console**
   - Open browser DevTools (F12)
   - Go to Console tab
   - Run this command:
   ```javascript
   // Get Privy instance from dashboard
   const privyApp = window.__PRIVY__;
   
   // Get access token
   const token = await privyApp.getAccessToken();
   console.log('Access Token:', token);
   
   // Copy to clipboard
   copy(token);
   ```

4. **Alternative: Use Privy's Test User**
   - Privy Dashboard → Settings → Test Users
   - Create a test user
   - Use the generated credentials

---

## 🔧 Method 2: Simple React App (Recommended for Development)

Buat minimal React app untuk login:

### 1. Create Test App

```bash
# In a separate directory
npx create-next-app@latest privy-test --typescript
cd privy-test
npm install @privy-io/react-auth
```

### 2. Create Login Page

**`app/page.tsx`:**
```typescript
'use client';

import { PrivyProvider, usePrivy } from '@privy-io/react-auth';
import { useState } from 'react';

function LoginButton() {
  const { login, logout, authenticated, getAccessToken } = usePrivy();
  const [token, setToken] = useState('');

  const handleGetToken = async () => {
    const accessToken = await getAccessToken();
    setToken(accessToken || '');
    console.log('Access Token:', accessToken);
  };

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Get Privy Access Token</h1>
      
      {!authenticated ? (
        <button onClick={login} style={{ padding: '12px 24px', fontSize: '16px' }}>
          Login with Privy
        </button>
      ) : (
        <div>
          <p>✅ Logged in!</p>
          <button onClick={handleGetToken} style={{ padding: '12px 24px', fontSize: '16px', marginRight: '10px' }}>
            Get Access Token
          </button>
          <button onClick={logout} style={{ padding: '12px 24px', fontSize: '16px' }}>
            Logout
          </button>
          
          {token && (
            <div style={{ marginTop: '20px', padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
              <strong>Access Token:</strong>
              <pre style={{ 
                background: 'white', 
                padding: '10px', 
                borderRadius: '4px', 
                overflow: 'auto',
                fontSize: '12px',
                wordBreak: 'break-all'
              }}>
                {token}
              </pre>
              <button 
                onClick={() => navigator.clipboard.writeText(token)}
                style={{ padding: '8px 16px', marginTop: '10px' }}
              >
                📋 Copy Token
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <PrivyProvider
      appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID || 'YOUR_PRIVY_APP_ID'}
      config={{
        loginMethods: ['email', 'wallet'],
        appearance: {
          theme: 'light',
        },
      }}
    >
      <LoginButton />
    </PrivyProvider>
  );
}
```

### 3. Add Environment Variable

**`.env.local`:**
```
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id_here
```

### 4. Run and Get Token

```bash
npm run dev
# Open http://localhost:3000
# Login → Click "Get Access Token" → Copy
```

---

## 🛠️ Method 3: Use Privy API Directly (Advanced)

Jika Anda sudah punya wallet atau email yang terdaftar:

### Using cURL:

```bash
# 1. Request authentication challenge
curl -X POST https://auth.privy.io/api/v1/siwe/init \
  -H "Content-Type: application/json" \
  -H "privy-app-id: YOUR_PRIVY_APP_ID" \
  -d '{
    "address": "0xYourWalletAddress"
  }'

# 2. Sign the message with your wallet
# (Use MetaMask, WalletConnect, etc.)

# 3. Submit signature to get token
curl -X POST https://auth.privy.io/api/v1/siwe/authenticate \
  -H "Content-Type: application/json" \
  -H "privy-app-id: YOUR_PRIVY_APP_ID" \
  -d '{
    "message": "...",
    "signature": "0x...",
    "chainId": "eip155:1"
  }'
```

---

## 📱 Method 4: Browser Console (Quick & Dirty)

Jika Anda punya akses ke app yang sudah integrate Privy:

### 1. Open App in Browser
- Buka app yang sudah pakai Privy
- Login seperti biasa

### 2. Open DevTools Console
- Press F12 atau Cmd+Option+I (Mac)
- Go to Console tab

### 3. Extract Token
```javascript
// Method 1: From localStorage
const privyData = JSON.parse(localStorage.getItem('privy:token') || '{}');
console.log('Token:', privyData.access_token);
copy(privyData.access_token);

// Method 2: From session
const token = sessionStorage.getItem('privy:access_token');
console.log('Token:', token);
copy(token);

// Method 3: Intercept network requests
// Go to Network tab → Filter "privy" → Look for token in headers
```

---

## 🔐 Method 5: Mock Token for Development (Testing Only)

**⚠️ WARNING: Only for local development testing!**

Temporarily bypass Privy auth untuk testing:

### 1. Create Mock Auth Endpoint

**`app/api/auth/mock/route.ts`:**
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

// ⚠️ ONLY FOR DEVELOPMENT - REMOVE IN PRODUCTION
export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.json({ error: 'Not available in production' }, { status: 403 });
  }

  try {
    const { email, walletAddress } = await request.json();

    // Create or get test user
    const user = await prisma.user.upsert({
      where: { 
        walletAddress: walletAddress || 'test-wallet-' + Date.now() 
      },
      update: {},
      create: {
        walletAddress: walletAddress || 'test-wallet-' + Date.now(),
        email: email || `test-${Date.now()}@example.com`,
        coinBalance: 1000, // Give lots of coins for testing
      },
    });

    // Generate mock token (just use user ID for testing)
    const mockToken = `mock_${user.id}_${Date.now()}`;

    return NextResponse.json({
      success: true,
      token: mockToken,
      user,
      note: '⚠️ This is a MOCK token for development only'
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create mock user' }, { status: 500 });
  }
}
```

### 2. Modify Auth Middleware (Development Only)

**`lib/auth.ts`:**
```typescript
export async function verifyPrivyToken(token: string): Promise<PrivyUser | null> {
  // ⚠️ DEVELOPMENT ONLY: Accept mock tokens
  if (process.env.NODE_ENV === 'development' && token.startsWith('mock_')) {
    const userId = token.split('_')[1];
    const user = await prisma.user.findUnique({ where: { id: userId } });
    
    if (user) {
      return {
        id: user.walletAddress,
        wallet: { address: user.walletAddress },
        email: { address: user.email || undefined },
      };
    }
  }

  // Normal Privy verification
  // ... existing code
}
```

### 3. Get Mock Token

```bash
curl -X POST http://localhost:3000/api/auth/mock \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "walletAddress": "0x1234567890123456789012345678901234567890"
  }'

# Response:
# {
#   "success": true,
#   "token": "mock_user-id_timestamp",
#   "user": { ... }
# }
```

### 4. Use in Postman

Set `privy_access_token` to the mock token dari response.

**⚠️ IMPORTANT: Remove mock auth before production!**

---

## 📋 Quick Comparison

| Method | Difficulty | Best For | Setup Time |
|--------|-----------|----------|------------|
| **Privy Dashboard** | ⭐ Easy | Quick testing | 2 min |
| **Simple React App** | ⭐⭐ Medium | Development | 10 min |
| **Privy API Direct** | ⭐⭐⭐ Hard | Advanced users | 15 min |
| **Browser Console** | ⭐ Easy | Existing apps | 1 min |
| **Mock Token** | ⭐⭐ Medium | Local testing | 5 min |

---

## 🎯 Recommended Approach

### For Quick Testing:
1. Use **Method 5 (Mock Token)** untuk immediate testing
2. Atau **Method 1 (Privy Dashboard)** jika sudah punya app

### For Development:
1. Create **Method 2 (Simple React App)** sebagai auth helper
2. Keep it running di port berbeda (e.g., 3001)
3. Login sekali, copy token, use for testing

### For Production:
1. Build proper frontend dengan Privy integration
2. Never use mock tokens!
3. Implement proper token refresh

---

## 💡 Pro Tips

### 1. Token Expiration
Privy tokens expire after ~1 hour. Jika expired:
- Re-login untuk get new token
- Atau implement token refresh di frontend

### 2. Save Token Temporarily
```bash
# Save to file for reuse
echo "your_token_here" > .privy-token

# Use in cURL
export PRIVY_TOKEN=$(cat .privy-token)
```

### 3. Multiple Test Users
Create multiple mock users untuk test different scenarios:
```bash
# User 1: High balance
curl -X POST http://localhost:3000/api/auth/mock \
  -d '{"email":"rich@test.com"}' | jq -r '.token'

# User 2: Low balance
curl -X POST http://localhost:3000/api/auth/mock \
  -d '{"email":"poor@test.com"}' | jq -r '.token'
```

---

## 🔗 Resources

- **Privy Docs**: https://docs.privy.io
- **Privy Dashboard**: https://dashboard.privy.io
- **Privy React Auth**: https://www.npmjs.com/package/@privy-io/react-auth

---

## ❓ Troubleshooting

### "Invalid token" error
- Check token hasn't expired
- Verify Privy App ID matches
- Ensure token is properly formatted

### "User not found" error
- Token valid but user not in database
- Call `/api/auth/privy` first to create user
- Or use mock token method

### Token won't copy
- Try manual copy-paste
- Check clipboard permissions
- Use `console.log()` instead of `copy()`
