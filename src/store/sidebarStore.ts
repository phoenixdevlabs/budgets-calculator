import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SidebarState {
    isCollapsed: boolean;
    sidebarAnimationState: "expanding" | "collapsing" | "idle";
    collapseSidebar: () => void;
    expandSidebar: () => void;
    onSidebarAnimationEnd: () => void;
}

export const useSidebarState = create<SidebarState>()(
    persist(
        (set) => ({
            isCollapsed: false,
            sidebarAnimationState: "idle",
            collapseSidebar: () =>
                set({ isCollapsed: true, sidebarAnimationState: "collapsing" }),
            expandSidebar: () =>
                set({ isCollapsed: false, sidebarAnimationState: "expanding" }),
            onSidebarAnimationEnd: () => set({ sidebarAnimationState: "idle" }),
        }),
        {
            name: "sidebar-storage",
        },
    ),
);
