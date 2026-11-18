"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
//import { User } from "@/types";
import { type User } from "@supabase/supabase-js" 

interface UserState {
    user: User | null;
    hasHydrated: boolean;
    setUser: (user: User | null) => void;
    setHasHydrated: () => void;
}

export const useUserStore = create<UserState>()(
    persist(
        (set) => ({
            user: null,
            hasHydrated: false,
            setUser: (user: User | null) => set(() => ({ user })),
            setHasHydrated: () => set(() => ({ hasHydrated: true })),
        }),
        {
            name: "user-storage",
            onRehydrateStorage: () => (state) => {
                state?.setHasHydrated();
            },
        },
    ),
);
