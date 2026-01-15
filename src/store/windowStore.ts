import { create } from 'zustand';

export interface WindowState {
    id: string;
    title: string;
    isOpen: boolean;
    isMinimized: boolean;
    isMaximized: boolean;
    zIndex: number;
    content: React.ReactNode;
    icon?: string;
    type?: string;
}

interface WindowStore {
    windows: Record<string, WindowState>;
    activeWindowId: string | null;
    maxZIndex: number;
    openWindow: (id: string, title: string, content: React.ReactNode, icon?: string, type?: string) => void;
    closeWindow: (id: string) => void;
    minimizeWindow: (id: string) => void;
    restoreWindow: (id: string) => void;
    toggleMaximize: (id: string) => void;
    focusWindow: (id: string) => void;
}

export const useWindowStore = create<WindowStore>((set) => ({
    windows: {},
    activeWindowId: null,
    maxZIndex: 10,

    openWindow: (id, title, content, icon, type) =>
        set((state) => {
            // If already open, just focus and restore it
            if (state.windows[id]) {
                return {
                    activeWindowId: id,
                    maxZIndex: state.maxZIndex + 1,
                    windows: {
                        ...state.windows,
                        [id]: {
                            ...state.windows[id],
                            isMinimized: false,
                            zIndex: state.maxZIndex + 1
                        }
                    }
                };
            }

            return {
                activeWindowId: id,
                maxZIndex: state.maxZIndex + 1,
                windows: {
                    ...state.windows,
                    [id]: {
                        id,
                        title,
                        isOpen: true,
                        isMinimized: false,
                        isMaximized: false,
                        zIndex: state.maxZIndex + 1,
                        content,
                        icon,
                        type
                    },
                },
            };
        }),

    closeWindow: (id) =>
        set((state) => {
            const newWindows = { ...state.windows };
            delete newWindows[id];
            return { windows: newWindows, activeWindowId: null };
        }),

    minimizeWindow: (id) =>
        set((state) => ({
            windows: {
                ...state.windows,
                [id]: { ...state.windows[id], isMinimized: true },
            },
            activeWindowId: null, // Deselect when minimizing
        })),

    restoreWindow: (id) =>
        set((state) => ({
            activeWindowId: id,
            maxZIndex: state.maxZIndex + 1,
            windows: {
                ...state.windows,
                [id]: { ...state.windows[id], isMinimized: false, zIndex: state.maxZIndex + 1 }
            }
        })),

    toggleMaximize: (id) =>
        set((state) => {
            const window = state.windows[id];
            const isMaximized = !window.isMaximized;
            return {
                windows: {
                    ...state.windows,
                    [id]: { ...window, isMaximized, zIndex: state.maxZIndex + 1 }
                },
                activeWindowId: id,
                maxZIndex: state.maxZIndex + 1
            };
        }),

    focusWindow: (id) =>
        set((state) => ({
            activeWindowId: id,
            maxZIndex: state.maxZIndex + 1,
            windows: {
                ...state.windows,
                [id]: { ...state.windows[id], zIndex: state.maxZIndex + 1 },
            },
        })),
}));
