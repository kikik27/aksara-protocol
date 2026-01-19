import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { usePrivy } from "@privy-io/react-auth";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect } from "react";
import type { User } from "@prisma/client";

/**
 * Sync user with backend after Privy authentication
 */
async function syncUserWithBackend(accessToken: string): Promise<User> {
    const response = await fetch("/api/auth/privy", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ accessToken }),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to sync user");
    }

    const data = await response.json();
    return data.user;
}

/**
 * Custom hook to manage user authentication and data
 * Automatically syncs with backend after Privy login
 */
export function useUser() {
    const { getAccessToken, authenticated, ready } = usePrivy();
    const { setUser, setAccessToken, clearAuth, user: storedUser } = useAuthStore();
    const queryClient = useQueryClient();

    // Sync user with backend when authenticated
    const syncMutation = useMutation({
        mutationFn: async () => {
            const token = await getAccessToken();
            if (!token) throw new Error("No access token");

            // Store token in Zustand
            setAccessToken(token);

            // Sync with backend
            const user = await syncUserWithBackend(token);
            setUser(user);
            return user;
        },
        onSuccess: (user) => {
            // Update query cache
            queryClient.setQueryData(["user"], user);
        },
        onError: (error) => {
            console.error("Failed to sync user:", error);
            clearAuth();
        },
    });

    // Auto-sync when user becomes authenticated
    useEffect(() => {
        if (ready && authenticated && !storedUser) {
            syncMutation.mutate();
        }
    }, [ready, authenticated, storedUser]);

    // Query for user data (will use cached data from sync)
    const query = useQuery({
        queryKey: ["user"],
        queryFn: async () => {
            const token = await getAccessToken();
            if (!token) throw new Error("No access token");

            const user = await syncUserWithBackend(token);
            setUser(user);
            return user;
        },
        enabled: authenticated && ready,
        staleTime: 5 * 60 * 1000, // 5 minutes
        retry: 2,
    });

    // Mutation to update balance optimistically
    const updateBalanceMutation = useMutation({
        mutationFn: async (newBalance: string) => {
            return { coinBalance: newBalance };
        },
        onMutate: async (newBalance) => {
            await queryClient.cancelQueries({ queryKey: ["user"] });
            const previousUser = queryClient.getQueryData<User>(["user"]);

            if (previousUser) {
                queryClient.setQueryData<User>(["user"], {
                    ...previousUser,
                    coinBalance: newBalance,
                });
            }

            return { previousUser };
        },
        onError: (err, newBalance, context) => {
            if (context?.previousUser) {
                queryClient.setQueryData(["user"], context.previousUser);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ["user"] });
        },
    });

    return {
        user: storedUser || query.data,
        isLoading: query.isLoading || syncMutation.isPending,
        isError: query.isError,
        error: query.error,
        refetch: query.refetch,
        updateBalance: updateBalanceMutation.mutate,
        isSyncing: syncMutation.isPending,
    };
}
