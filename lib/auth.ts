import { PrivyClient } from '@privy-io/server-auth';
import { config } from './config';
import { NextRequest } from 'next/server';

// Initialize Privy client
const privyClient = new PrivyClient(config.privy.appId, config.privy.appSecret);

/**
 * Verify Privy access token and return user info
 */
export async function verifyPrivyToken(accessToken: string) {
    try {
        const verifiedClaims = await privyClient.verifyAuthToken(accessToken);
        return verifiedClaims;
    } catch (error) {
        console.error('Privy token verification failed:', error);
        return null;
    }
}

/**
 * Get user from Privy token
 */
export async function getUserFromPrivy(privyUserId: string) {
    try {
        const user = await privyClient.getUser(privyUserId);
        return user;
    } catch (error) {
        console.error('Failed to get Privy user:', error);
        return null;
    }
}

/**
 * Middleware to protect API routes
 * Extract and verify Privy token from Authorization header
 */
export async function authenticateRequest(request: NextRequest) {
    const authHeader = request.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return { authenticated: false, error: 'Missing or invalid authorization header' };
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    const verifiedClaims = await verifyPrivyToken(token);

    if (!verifiedClaims) {
        return { authenticated: false, error: 'Invalid or expired token' };
    }

    return {
        authenticated: true,
        userId: verifiedClaims.userId,
        claims: verifiedClaims,
    };
}

/**
 * Extract wallet address from Privy user
 */
export function extractWalletAddress(privyUser: any): string | null {
    // Privy users can have multiple linked accounts
    const walletAccount = privyUser.linkedAccounts?.find(
        (account: any) => account.type === 'wallet'
    );

    return walletAccount?.address || null;
}

/**
 * Extract email from Privy user
 */
export function extractEmail(privyUser: any): string | null {
    const emailAccount = privyUser.linkedAccounts?.find(
        (account: any) => account.type === 'email'
    );

    return emailAccount?.address || null;
}
