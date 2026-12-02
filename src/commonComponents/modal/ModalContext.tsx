"use client";

import { createContext, useContext, useState } from "react";
import { createModalStore, ModalName, ModalStore } from "@/commonComponents/modal/modalStore";
import { useStore } from "zustand";

const ModalContext = createContext<ReturnType<typeof createModalStore> | null>(null);

interface ModalProviderProps {
    children: React.ReactNode;
    modalName: ModalName;
}

export const ModalProvider = ({ children, modalName }: ModalProviderProps) => {
    const [store] = useState(() => createModalStore(modalName));

    return (
        <ModalContext.Provider value={store}>
            {children}
        </ModalContext.Provider>
    );
}

export function useModalStore<T>(selector: (state: ModalStore) => T): T {
    const store = useContext(ModalContext);
    if (!store) {
        throw new Error("useModalStore must be used within a ModalProvider");
    }
    return useStore(store, selector);
}