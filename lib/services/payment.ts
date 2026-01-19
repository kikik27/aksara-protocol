import { x402ResourceServer, HTTPFacilitatorClient } from '@x402/core/server';
import { registerExactEvmScheme } from '@x402/evm/exact/server';
import { config } from '../config';
import { prisma } from '../db';

/**
 * X402 Payment Service (Seller Side)
 * 
 * Konsep:
 * - Seller (Server) = Kita, yang menerima pembayaran untuk API
 * - Buyer (Client) = User yang membayar untuk menggunakan API
 * 
 * Flow:
 * 1. Client request ke protected endpoint tanpa payment
 * 2. Server respond 402 dengan payment instructions
 * 3. Client sign payment dan kirim ulang dengan PAYMENT-SIGNATURE header
 * 4. Server verify payment via facilitator
 * 5. Jika valid, return API response
 */

// Create facilitator client
const facilitatorClient = new HTTPFacilitatorClient({
    url: config.x402.facilitatorUrl,
});

// Initialize X402 resource server for Next.js
export const x402Server = new x402ResourceServer(facilitatorClient);

// Register EVM payment scheme with Base Sepolia support
registerExactEvmScheme(x402Server, {
    // Specify networks to support (Base Sepolia for testing)
    networks: ['eip155:84532'], // Base Sepolia in CAIP-2 format
});

/**
 * Create payment-protected route configuration
 */
export function createPaymentRoute(params: {
    path: string;
    price: string; // Price in ETH (e.g., "0.001")
    description: string;
}) {
    return {
        path: params.path,
        price: params.price,
        metadata: {
            description: params.description,
            service: 'Social Media AI Optimization API',
        },
    };
}

/**
 * Payment routes configuration
 * Define which endpoints require payment dan berapa harganya
 */
export const paymentRoutes = {
    // Content generation - 0.001 ETH per request
    contentGeneration: createPaymentRoute({
        path: '/api/content/generate',
        price: '0.001',
        description: 'AI-powered social media content generation',
    }),

    // Image generation - 0.002 ETH per request
    imageGeneration: createPaymentRoute({
        path: '/api/ai/generate-image',
        price: '0.002',
        description: 'AI-powered image generation',
    }),

    // Viral content scraping - 0.0005 ETH per request
    viralScraping: createPaymentRoute({
        path: '/api/viral-content/scrape',
        price: '0.0005',
        description: 'Scrape viral social media content',
    }),
};

/**
 * Helper untuk check apakah request sudah dibayar
 * Digunakan di API routes untuk validasi payment
 */
export function isPaymentValid(request: Request): boolean {
    // X402 middleware akan set header ini jika payment valid
    const paymentVerified = request.headers.get('x-payment-verified');
    return paymentVerified === 'true';
}

/**
 * Get payment info from request
 */
export function getPaymentInfo(request: Request) {
    return {
        verified: isPaymentValid(request),
        signature: request.headers.get('payment-signature'),
        amount: request.headers.get('x-payment-amount'),
        sender: request.headers.get('x-payment-sender'),
    };
}

/**
 * Deduct coins from user balance (for internal coin system)
 * This is separate from X402 Web3 payments
 */
export async function deductCoins(userId: string, amount: number): Promise<boolean> {
    try {
        // Check if user has enough coins
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: { coinBalance: true },
        });

        if (!user || Number(user.coinBalance) < amount) {
            return false;
        }

        // Deduct coins and create transaction
        await prisma.$transaction([
            prisma.user.update({
                where: { id: userId },
                data: {
                    coinBalance: {
                        decrement: amount,
                    },
                },
            }),
            prisma.transaction.create({
                data: {
                    userId,
                    amount: -amount,
                    type: 'DEDUCTION',
                    status: 'COMPLETED',
                },
            }),
        ]);

        return true;
    } catch (error) {
        console.error('Coin deduction failed:', error);
        return false;
    }
}

// Note: Untuk implementasi penuh X402:
// 1. Apply x402Middleware di middleware.ts (sudah dibuat)
// 2. Client side perlu install @x402/client untuk handle payment flow
// 3. User bisa pilih: bayar dengan Web3 (X402) atau internal coins
