"use client";

import  { create } from "zustand";

interface ProfileState {
    isOpen: boolean;
    openProfile: () => void;
    openProfileWithAnimation: () => void;
    closeProfile: () => void;
    closeProfileWithAnimation: () => void;
    toggleProfile: () => void;
    toggleProfileWithAnimation: () => void;
    profileAnimationState: "opening" | "closing" | "idle";
    setProfileAnimationState: (state: "opening" | "closing" | "idle") => void;
    onProfileAnimationEnd: () => void;
}

export const useProfileStore = create<ProfileState>((set) => ({
    isOpen: false,
    openProfile: () => set({ isOpen: true }),
    openProfileWithAnimation: () => set({ isOpen: true, profileAnimationState: "opening" }),
    closeProfile: () => set({ isOpen: false, profileAnimationState: "idle" }),
    closeProfileWithAnimation: () => set({ isOpen: false, profileAnimationState: "closing" }),
    toggleProfile: () => set((state) => ({ isOpen: !state.isOpen })),
    toggleProfileWithAnimation: () => set((state) => ({ isOpen: !state.isOpen, profileAnimationState: state.isOpen ? "closing" : "opening" })),
    profileAnimationState: "idle",
    setProfileAnimationState: (state) => set({ profileAnimationState: state }),
    onProfileAnimationEnd: () =>
        set((state) => ({
            profileAnimationState:
                !state.isOpen && state.profileAnimationState === "closing"
                    ? "idle"
                    : state.profileAnimationState,
        })),
}));