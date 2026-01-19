"use client";

import { useLogin } from "@privy-io/react-auth";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Premium Login Button - Teal/Cyan Theme
 * Based on reference design
 */
export function LoginButton() {
    const { login } = useLogin({
        onComplete: (user) => {
            console.log("✅ Privy login successful:", user);
        },
        onError: (error) => {
            console.error("❌ Privy login error:", error);
        },
    });

    return (
        <motion.button
            onClick={login}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-3.5 rounded-xl font-semibold text-base overflow-hidden"
        >
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-500 opacity-100 group-hover:opacity-90 transition-opacity" />

            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-500 blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />

            {/* Button content */}
            <span className="relative z-10 flex items-center gap-2 text-white">
                <Sparkles className="w-4 h-4" />
                Open Dapp
            </span>
        </motion.button>
    );
}
