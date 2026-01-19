import { useWallets } from "@privy-io/react-auth";
import { useMemo } from "react";

/**
 * Custom hook for wallet interactions
 * Wraps Privy's useWallets hook with additional utilities
 */
export function useWallet() {
    const { wallets } = useWallets();

    // Get the primary wallet (first connected wallet)
    const primaryWallet = useMemo(() => {
        return wallets.length > 0 ? wallets[0] : null;
    }, [wallets]);

    // Get wallet address
    const address = useMemo(() => {
        return primaryWallet?.address || null;
    }, [primaryWallet]);

    // Get chain ID
    const chainId = useMemo(() => {
        return primaryWallet?.chainId || null;
    }, [primaryWallet]);

    // Check if wallet is connected
    const isConnected = wallets.length > 0;

    return {
        wallets,
        primaryWallet,
        address,
        chainId,
        isConnected,
    };
}
