"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { queryClient } from "@/lib/queryClient";

/**
 * Providers wrapper component
 * Wraps the app with Privy authentication and TanStack Query
 */
export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <PrivyProvider
            appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID || ""}
            config={{
                // Appearance customization
                appearance: {
                    theme: "dark",
                    accentColor: "#8B5CF6",
                    logo: "/logo.png",
                },

                // Login methods
                loginMethods: ["wallet", "email", "google"],

                // Embedded wallets
                embeddedWallets: {
                    createOnLogin: "users-without-wallets",
                },

                // Supported chains
                supportedChains: [
                    {
                        id: 1,
                        name: "Ethereum",
                        network: "mainnet",
                        nativeCurrency: {
                            name: "Ether",
                            symbol: "ETH",
                            decimals: 18,
                        },
                        rpcUrls: {
                            default: {
                                http: ["https://eth.llamarpc.com"],
                            },
                            public: {
                                http: ["https://eth.llamarpc.com"],
                            },
                        },
                        blockExplorers: {
                            default: {
                                name: "Etherscan",
                                url: "https://etherscan.io",
                            },
                        },
                    },
                    {
                        id: 137,
                        name: "Polygon",
                        network: "polygon",
                        nativeCurrency: {
                            name: "MATIC",
                            symbol: "MATIC",
                            decimals: 18,
                        },
                        rpcUrls: {
                            default: {
                                http: ["https://polygon-rpc.com"],
                            },
                            public: {
                                http: ["https://polygon-rpc.com"],
                            },
                        },
                        blockExplorers: {
                            default: {
                                name: "PolygonScan",
                                url: "https://polygonscan.com",
                            },
                        },
                    },
                    {
                        id: 8453,
                        name: "Base",
                        network: "base",
                        nativeCurrency: {
                            name: "Ether",
                            symbol: "ETH",
                            decimals: 18,
                        },
                        rpcUrls: {
                            default: {
                                http: ["https://mainnet.base.org"],
                            },
                            public: {
                                http: ["https://mainnet.base.org"],
                            },
                        },
                        blockExplorers: {
                            default: {
                                name: "BaseScan",
                                url: "https://basescan.org",
                            },
                        },
                    },
                ],
            }}
        >
            <QueryClientProvider client={queryClient}>
                {children}

                {/* React Query Devtools - only in development */}
                {process.env.NODE_ENV === "development" && (
                    <ReactQueryDevtools initialIsOpen={false} />
                )}
            </QueryClientProvider>
        </PrivyProvider>
    );
}
