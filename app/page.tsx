"use client";

import { usePrivy } from "@privy-io/react-auth";
import { useUser } from "@/hooks/useUser";
import { LoginButton } from "@/components/auth/LoginButton";
import { WalletButton } from "@/components/auth/WalletButton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Sparkles, Zap, Shield, Coins, ArrowRight, Star, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function Home() {
  const { authenticated, ready } = usePrivy();
  const { user, isLoading, isSyncing } = useUser();

  // Debug logging
  useEffect(() => {
    if (ready) {
      console.log("Auth status:", { authenticated, user, isLoading, isSyncing });
    }
  }, [authenticated, user, isLoading, isSyncing, ready]);

  return (
    <div className="relative min-h-screen bg-[#0a1628] text-white overflow-hidden">
      {/* Geometric lines background - inspired by reference */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Left side lines */}
        <svg className="absolute left-0 top-0 w-1/2 h-full" viewBox="0 0 500 1000" preserveAspectRatio="none">
          <motion.line
            x1="0" y1="200" x2="500" y2="600"
            stroke="url(#gradient1)" strokeWidth="2" opacity="0.3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.line
            x1="0" y1="250" x2="500" y2="650"
            stroke="url(#gradient1)" strokeWidth="1.5" opacity="0.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, delay: 0.2, ease: "easeInOut" }}
          />
          <motion.line
            x1="0" y1="300" x2="500" y2="700"
            stroke="url(#gradient1)" strokeWidth="1" opacity="0.15"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, delay: 0.4, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#14b8a6" stopOpacity="0" />
              <stop offset="50%" stopColor="#14b8a6" stopOpacity="1" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Right side lines */}
        <svg className="absolute right-0 top-0 w-1/2 h-full" viewBox="0 0 500 1000" preserveAspectRatio="none">
          <motion.line
            x1="500" y1="200" x2="0" y2="600"
            stroke="url(#gradient2)" strokeWidth="2" opacity="0.3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.line
            x1="500" y1="250" x2="0" y2="650"
            stroke="url(#gradient2)" strokeWidth="1.5" opacity="0.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, delay: 0.2, ease: "easeInOut" }}
          />
          <motion.line
            x1="500" y1="300" x2="0" y2="700"
            stroke="url(#gradient2)" strokeWidth="1" opacity="0.15"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, delay: 0.4, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="gradient2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
              <stop offset="50%" stopColor="#14b8a6" stopOpacity="1" />
              <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating plus signs */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-teal-500/20 text-2xl"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            <Plus className="w-4 h-4" />
          </motion.div>
        ))}
      </div>

      {/* Navigation */}
      <nav className="relative z-50 backdrop-blur-xl bg-[#0f1f3a]/50 border-b border-teal-500/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">
              SosMed Assist
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-6"
          >
            <div className="hidden md:flex items-center gap-6 text-sm text-gray-400">
              <button className="hover:text-teal-400 transition-colors">For Users</button>
              <button className="hover:text-teal-400 transition-colors">Features</button>
              <button className="hover:text-teal-400 transition-colors">Pricing</button>
            </div>

            {authenticated && user ? (
              <>
                <Link href="/dashboard">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 rounded-lg bg-teal-500/10 border border-teal-500/20 hover:bg-teal-500/20 transition-all duration-300 text-teal-400 font-medium"
                  >
                    Dashboard
                  </motion.button>
                </Link>
                <WalletButton />
              </>
            ) : (
              <LoginButton />
            )}
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-20">
        <div className="text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Badge className="mb-6 px-4 py-2 bg-teal-500/10 text-teal-400 border border-teal-500/30 backdrop-blur-sm">
                <div className="w-2 h-2 bg-teal-400 rounded-full mr-2 animate-pulse" />
                LIVE MAINNET v0.01
              </Badge>
            </motion.div>

            {/* Main heading */}
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              <span className="text-gray-300">Create AI Agent</span>
              <br />
              <span className="text-white">Compete and Earn</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Decentralized auto-training platform where your
              <br />
              agent competes, earns and evolves
            </p>
          </motion.div>

          {/* CTA Button */}
          {!authenticated ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <LoginButton />
            </motion.div>
          ) : isSyncing ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-teal-400"
            >
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-teal-400 border-t-transparent rounded-full animate-spin" />
                Syncing with backend...
              </div>
            </motion.div>
          ) : (
            <Link href="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-white font-semibold text-lg shadow-2xl shadow-teal-500/30 transition-all duration-300 inline-flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                Open Dapp
              </motion.button>
            </Link>
          )}
        </div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-32 text-center"
        >
          <p className="text-gray-500 text-sm mb-8">Join 5,000+ companies already growing!</p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-50">
            {["Boltshift", "Lightbox", "FeatherDev", "GlobalBank"].map((company, i) => (
              <motion.div
                key={company}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.5, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="text-gray-400 font-semibold"
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
