import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * UI state interface
 */
interface UIState {
    // Theme
    isDarkMode: boolean;

    // Sidebar
    isSidebarOpen: boolean;

    // Modals
    isPaymentModalOpen: boolean;
    isProfileModalOpen: boolean;

    // Notifications
    notifications: Array<{
        id: string;
        type: "success" | "error" | "info" | "warning";
        message: string;
    }>;

    // Actions
    toggleDarkMode: () => void;
    toggleSidebar: () => void;
    setSidebarOpen: (open: boolean) => void;

    openPaymentModal: () => void;
    closePaymentModal: () => void;

    openProfileModal: () => void;
    closeProfileModal: () => void;

    addNotification: (
        type: "success" | "error" | "info" | "warning",
        message: string
    ) => void;
    removeNotification: (id: string) => void;
    clearNotifications: () => void;
}

/**
 * Zustand store for UI state
 * Persisted to localStorage
 */
export const useUIStore = create<UIState>()(
    persist(
        (set) => ({
            isDarkMode: true, // Default to dark mode for Web3
            isSidebarOpen: true,
            isPaymentModalOpen: false,
            isProfileModalOpen: false,
            notifications: [],

            toggleDarkMode: () =>
                set((state) => ({
                    isDarkMode: !state.isDarkMode,
                })),

            toggleSidebar: () =>
                set((state) => ({
                    isSidebarOpen: !state.isSidebarOpen,
                })),

            setSidebarOpen: (open) =>
                set({
                    isSidebarOpen: open,
                }),

            openPaymentModal: () =>
                set({
                    isPaymentModalOpen: true,
                }),

            closePaymentModal: () =>
                set({
                    isPaymentModalOpen: false,
                }),

            openProfileModal: () =>
                set({
                    isProfileModalOpen: true,
                }),

            closeProfileModal: () =>
                set({
                    isProfileModalOpen: false,
                }),

            addNotification: (type, message) =>
                set((state) => ({
                    notifications: [
                        ...state.notifications,
                        {
                            id: Date.now().toString(),
                            type,
                            message,
                        },
                    ],
                })),

            removeNotification: (id) =>
                set((state) => ({
                    notifications: state.notifications.filter((n) => n.id !== id),
                })),

            clearNotifications: () =>
                set({
                    notifications: [],
                }),
        }),
        {
            name: "ui-storage", // localStorage key
            partialize: (state) => ({
                isDarkMode: state.isDarkMode,
                isSidebarOpen: state.isSidebarOpen,
            }),
        }
    )
);
