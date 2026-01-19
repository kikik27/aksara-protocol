"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useWallet } from "@/hooks/useWallet";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Copy, LogOut, User, Wallet, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { shortenAddress, copyToClipboard } from "@/lib/utils";
import { useUIStore } from "@/store/useUIStore";

/**
 * Premium Wallet Button - Teal/Cyan Theme
 */
export function WalletButton() {
    const { logout } = usePrivy();
    const { address, isConnected } = useWallet();
    const { addNotification } = useUIStore();

    if (!isConnected || !address) {
        return null;
    }

    const handleCopyAddress = async () => {
        const success = await copyToClipboard(address);
        if (success) {
            addNotification("success", "Address copied!");
        } else {
            addNotification("error", "Failed to copy");
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 py-2 rounded-lg bg-teal-500/10 border border-teal-500/20 hover:bg-teal-500/20 transition-all duration-300 flex items-center gap-2"
                >
                    {/* Connected indicator */}
                    <div className="relative">
                        <div className="w-2 h-2 rounded-full bg-teal-400" />
                        <motion.div
                            className="absolute inset-0 w-2 h-2 rounded-full bg-teal-400"
                            animate={{
                                scale: [1, 1.5, 1],
                                opacity: [1, 0, 1],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                            }}
                        />
                    </div>

                    <span className="font-mono text-sm font-medium text-teal-400">
                        {shortenAddress(address)}
                    </span>
                    <ChevronDown className="w-4 h-4 text-gray-500" />
                </motion.button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
                align="end"
                className="w-56 mt-2 bg-[#0f1f3a]/95 backdrop-blur-xl border border-teal-500/20 shadow-2xl shadow-teal-500/10"
            >
                <DropdownMenuLabel className="font-normal px-4 py-3">
                    <div className="flex flex-col space-y-2">
                        <p className="text-sm font-semibold text-white">Connected Wallet</p>
                        <p className="text-xs text-gray-400 font-mono bg-teal-500/10 px-2 py-1 rounded">
                            {shortenAddress(address, 8)}
                        </p>
                    </div>
                </DropdownMenuLabel>

                <DropdownMenuSeparator className="bg-teal-500/10" />

                <DropdownMenuItem
                    onClick={handleCopyAddress}
                    className="cursor-pointer px-4 py-2.5 hover:bg-teal-500/10 focus:bg-teal-500/10 text-gray-300 hover:text-white transition-colors"
                >
                    <Copy className="mr-3 h-4 w-4 text-teal-400" />
                    <span>Copy Address</span>
                </DropdownMenuItem>

                <DropdownMenuItem className="cursor-pointer px-4 py-2.5 hover:bg-teal-500/10 focus:bg-teal-500/10 text-gray-300 hover:text-white transition-colors">
                    <User className="mr-3 h-4 w-4 text-cyan-400" />
                    <span>View Profile</span>
                </DropdownMenuItem>

                <DropdownMenuSeparator className="bg-teal-500/10" />

                <DropdownMenuItem
                    onClick={logout}
                    className="cursor-pointer px-4 py-2.5 hover:bg-red-500/10 focus:bg-red-500/10 text-red-400 hover:text-red-300 transition-colors"
                >
                    <LogOut className="mr-3 h-4 w-4" />
                    <span>Disconnect</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
