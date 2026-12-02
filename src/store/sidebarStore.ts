import { create } from "zustand";
import Cookies from "js-cookie";

interface SidebarState {
    isCollapsed: boolean;
    sidebarAnimationState: "expanding" | "collapsing" | "idle";
    isInitialized: boolean;
    initialize: (isCollapsed: boolean) => void;
    collapseSidebar: () => void;
    expandSidebar: () => void;
    onSidebarAnimationEnd: () => void;
}

export const useSidebarState = create<SidebarState>((set, get) => ({
    isCollapsed: false,
    sidebarAnimationState: "idle",
    isInitialized: false,
    initialize: (isCollapsed) => {
        if (!get().isInitialized) {
            set({ isCollapsed, isInitialized: true });
        }
    },
    collapseSidebar: () => {
        Cookies.set("sidebar-isCollapsed", "true");
        set({ isCollapsed: true, sidebarAnimationState: "collapsing" });
    },
    expandSidebar: () => {
        Cookies.set("sidebar-isCollapsed", "false");
        set({ isCollapsed: false, sidebarAnimationState: "expanding" });
    },
    onSidebarAnimationEnd: () => set({ sidebarAnimationState: "idle" }),
}));

/* export const useSidebarState = create<SidebarState>()(
    persist(
        (set) => ({
            isCollapsed: false,
            sidebarAnimationState: "idle",
            collapseSidebar: () =>
                set({ isCollapsed: true, sidebarAnimationState: "collapsing" }),
            expandSidebar: () =>
                set({ isCollapsed: false, sidebarAnimationState: "expanding" }),
            onSidebarAnimationEnd: () => set({ sidebarAnimationState: "idle" }),
            hasHydrated: false,
            setHasHydrated: () => set(() => ({ hasHydrated: true })),
        }),
        {
            name: "sidebar-storage",
            partialize: (state) => ({ isCollapsed: state.isCollapsed }),
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated();
            },
        },
    ),
); */
