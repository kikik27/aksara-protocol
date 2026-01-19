import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * User data interface
 */
interface User {
    id: string;
    walletAddress: string | null;
    email: string | null;
    coinBalance: string;
    privyUserId: string;
}

/**
 * Authentication store state
 */
interface AuthState {
    user: User | null;
    accessToken: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;

    // Actions
    setUser: (user: User) => void;
    setAccessToken: (token: string) => void;
    updateBalance: (newBalance: string) => void;
    clearAuth: () => void;
    setLoading: (loading: boolean) => void;
}

/**
 * Zustand store for authentication state
 * Persisted to localStorage
 */
export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            accessToken: null,
            isAuthenticated: false,
            isLoading: false,

            setUser: (user) =>
                set({
                    user,
                    isAuthenticated: true,
                }),

            setAccessToken: (token) =>
                set({
                    accessToken: token,
                }),

            updateBalance: (newBalance) =>
                set((state) => ({
                    user: state.user
                        ? {
                            ...state.user,
                            coinBalance: newBalance,
                        }
                        : null,
                })),

            clearAuth: () =>
                set({
                    user: null,
                    accessToken: null,
                    isAuthenticated: false,
                }),

            setLoading: (loading) =>
                set({
                    isLoading: loading,
                }),
        }),
        {
            name: "auth-storage", // localStorage key
            partialize: (state) => ({
                user: state.user,
                accessToken: state.accessToken,
                isAuthenticated: state.isAuthenticated,
            }),
        }
    )
);
