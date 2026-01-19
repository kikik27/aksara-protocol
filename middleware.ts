import { paymentProxy } from '@x402/next';
import { x402Server, paymentRoutes } from '@/lib/services/payment';

/**
 * X402 Payment Proxy untuk Next.js 15
 * 
 * Di Next.js 15, kita langsung export proxy sebagai default middleware
 * Proxy ini akan intercept semua requests dan apply X402 payment logic
 * untuk protected routes yang didefinisikan di payment.ts
 */

// Build and export payment proxy directly (Next.js 15 pattern)
export default paymentProxy(
    {
        // Define protected routes and their payment requirements
        [paymentRoutes.contentGeneration.path]: {
            accepts: {
                scheme: 'exact',
                payTo: process.env.X402_RECEIVING_WALLET as `0x${string}`,
                price: paymentRoutes.contentGeneration.price,
                network: 'eip155:84532', // Base Sepolia
            },
            description: paymentRoutes.contentGeneration.metadata.description,
            mimeType: 'application/json',
        },
        [paymentRoutes.imageGeneration.path]: {
            accepts: {
                scheme: 'exact',
                payTo: process.env.X402_RECEIVING_WALLET as `0x${string}`,
                price: paymentRoutes.imageGeneration.price,
                network: 'eip155:84532',
            },
            description: paymentRoutes.imageGeneration.metadata.description,
            mimeType: 'application/json',
        },
        [paymentRoutes.viralScraping.path]: {
            accepts: {
                scheme: 'exact',
                payTo: process.env.X402_RECEIVING_WALLET as `0x${string}`,
                price: paymentRoutes.viralScraping.price,
                network: 'eip155:84532',
            },
            description: paymentRoutes.viralScraping.metadata.description,
            mimeType: 'application/json',
        },
    },
    x402Server
);

// Configure which paths should use this middleware
export const config = {
    matcher: [
        '/api/content/generate',
        '/api/ai/generate-image',
        '/api/viral-content/scrape',
    ],
};
