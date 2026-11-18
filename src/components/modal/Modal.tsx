"use client";
import "./modal.scss";
import { useEffect } from "react";
import { XIcon } from "@phosphor-icons/react";
import { ModalProvider, useModalStore } from "@/components/modal/ModalContext";
import { ModalName, useModalTrigger } from "@/components/modal/modalStore";

export const Modal = ({
    name,
    onClose,
    children,
}: {
    name: ModalName;
    onClose?: () => void;
    children: React.ReactNode;
}) => {

    return (
        <ModalProvider modalName={name}>
            <ModalContent onClose={onClose}>
                {children}
            </ModalContent>
        </ModalProvider>
    );
}

const ModalContent = ({
    onClose,
    children,
}: {
    onClose?: () => void;
    children: React.ReactNode;
}) => {
    const isOpen = useModalStore((state) => state.isOpen);
    const closeModalWithAnimation = useModalStore(
        (state) => state.closeModalWithAnimation,
    );
    const openModalWithAnimation = useModalStore((state) => state.openModalWithAnimation);
    const modalAnimationState = useModalStore(
        (state) => state.modalAnimationState,
    );
    const onModalAnimationEnd = useModalStore(
        (state) => state.onModalAnimationEnd,
    );
    const modalName = useModalStore((state) => state.modalName);

    const { activeModal, triggerClose } = useModalTrigger();

    useEffect(() => {
        if (!isOpen) return;

        console.log(modalName);

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                closeModalWithAnimation();
                triggerClose();
            }
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, closeModalWithAnimation, triggerClose, modalName]);

    useEffect(() => {
        if (activeModal === modalName && !isOpen) {
            openModalWithAnimation();
        }
    }, [activeModal, modalName, isOpen, openModalWithAnimation]);

    const handleClose = () => {
        closeModalWithAnimation();
        triggerClose(); // Limpa o estado global ao fechar
    };

    return (
        <div
            className={`add-budget-modal${modalAnimationState === "opening" ? " add-budget-modal--open" : ""}${modalAnimationState === "closing" ? " add-budget-modal--close" : ""}`}
            onAnimationEnd={() => onModalAnimationEnd()}
        >
            <button
                className="icon add-budget-modal__icon-close"
                onClick={() => {
                    handleClose();
                    onClose?.();
                }}
            >
                <XIcon size={24} />
            </button>
            {children}
        </div>
    );
};
