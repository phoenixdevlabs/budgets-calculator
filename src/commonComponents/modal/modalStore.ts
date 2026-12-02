import { create, createStore } from "zustand";

export type ModalName = "budgetsModal" | "budgetItemConfigurationModal";

interface ModalState {
    modalName: ModalName;
    isOpen: boolean;
    modalAnimationState: "opening" | "closing" | "idle";
}

interface ModalActions {
    openModal: () => void;
    openModalWithAnimation: () => void;
    closeModal: () => void;
    closeModalWithAnimation: () => void;
    setModalAnimationState: (state: "opening" | "closing" | "idle") => void;
    onModalAnimationEnd: () => void;
}

export type ModalStore = ModalState & ModalActions;

export const createModalStore = (modalName: ModalName) => {
    return createStore<ModalStore>()((set) => ({
        modalName,
        isOpen: false,
        modalAnimationState: "idle",

        openModal: () => set({ isOpen: true }),
        openModalWithAnimation: () =>
            set({ isOpen: true, modalAnimationState: "opening" }),
        closeModal: () => set({ isOpen: false, modalAnimationState: "idle" }),
        closeModalWithAnimation: () =>
            set({ isOpen: false, modalAnimationState: "closing" }),
        setModalAnimationState: (state) => set({ modalAnimationState: state }),
        onModalAnimationEnd: () =>
            set((state) => ({
                modalAnimationState:
                    !state.isOpen && state.modalAnimationState === "closing"
                        ? "idle"
                        : state.modalAnimationState,
            })),
    }));
};


interface ModalTriggerStore {
    activeModal: ModalName | null;
    triggerOpen: (name: ModalName) => void;
    triggerClose: () => void;
}

export const useModalTrigger = create<ModalTriggerStore>((set) => ({
    activeModal: null,
    triggerOpen: (name) => set({ activeModal: name }),
    triggerClose: () => set({ activeModal: null }),
}));