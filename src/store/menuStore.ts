"use client";

import { create } from "zustand";

interface MenuState {
    isOpen: boolean;
    openMenu: () => void;
    openMenuWithAnimation: () => void;
    closeMenu: () => void;
    closeMenuWithAnimation: () => void;
    menuAnimationState: "opening" | "closing" | "idle";
    setMenuAnimationState: (state: "opening" | "closing" | "idle") => void;
    onMenuAnimationEnd: () => void;
}

export const useMenuStore = create<MenuState>((set) => ({
    isOpen: false,
    openMenu: () => set({ isOpen: true }),
    openMenuWithAnimation: () =>
        set({ isOpen: true, menuAnimationState: "opening" }),
    closeMenu: () => set({ isOpen: false, menuAnimationState: "idle" }),
    closeMenuWithAnimation: () =>
        set({ isOpen: false, menuAnimationState: "closing" }),
    menuAnimationState: "idle",
    setMenuAnimationState: (state) => set({ menuAnimationState: state }),
    onMenuAnimationEnd: () =>
        set((state) => ({
            menuAnimationState:
                !state.isOpen && state.menuAnimationState === "closing"
                    ? "idle"
                    : state.menuAnimationState,
        })),
}));
