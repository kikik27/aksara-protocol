/**
 * Web3 Theme Configuration
 * Color palette and design tokens for the application
 */

export const theme = {
    colors: {
        // Primary gradient colors
        primary: {
            purple: "#8B5CF6",
            cyan: "#06B6D4",
            blue: "#3B82F6",
        },

        // Background colors
        background: {
            dark: "#0A0A0A",
            darker: "#050505",
            card: "rgba(255, 255, 255, 0.05)",
        },

        // Text colors
        text: {
            primary: "#FFFFFF",
            secondary: "#A1A1AA",
            muted: "#71717A",
        },

        // Border colors
        border: {
            default: "rgba(255, 255, 255, 0.1)",
            glow: "rgba(139, 92, 246, 0.3)",
        },
    },

    // Glassmorphism effect
    glass: {
        background: "rgba(255, 255, 255, 0.05)",
        border: "rgba(255, 255, 255, 0.1)",
        blur: "blur(12px)",
    },

    // Gradient definitions
    gradients: {
        primary: "linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)",
        secondary: "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)",
        accent: "linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)",
    },

    // Animation durations
    animation: {
        fast: "150ms",
        normal: "300ms",
        slow: "500ms",
    },

    // Typography
    fonts: {
        sans: "var(--font-geist-sans)",
        mono: "var(--font-geist-mono)",
    },
} as const;

export type Theme = typeof theme;
