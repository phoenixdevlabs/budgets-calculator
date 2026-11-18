"use client";

import { create } from "zustand";

interface ScreenState {
    isSmallScreen: boolean;
    setIsSmallScreen: (isSmall: boolean) => void;
}

export const useScreenStore = create<ScreenState>((set) => ({
    isSmallScreen: false,
    setIsSmallScreen: (isSmall) => set({ isSmallScreen: isSmall }),
}));