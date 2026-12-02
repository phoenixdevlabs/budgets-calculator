"use client";
import "./modal.scss";
import { useCallback, useEffect, useRef, useState } from "react";
import { XIcon } from "@phosphor-icons/react";
import {
    ModalProvider,
    useModalStore,
} from "@/commonComponents/modal/ModalContext";
import {
    ModalName,
    useModalTrigger,
} from "@/commonComponents/modal/modalStore";

export const Modal = ({
    name,
    onClose,
    hasUnsavedChanges = false,
    children,
}: {
    name: ModalName;
    onClose?: () => void;
    hasUnsavedChanges?: boolean;
    children: React.ReactNode;
}) => {
    return (
        <ModalProvider modalName={name}>
            <ModalContent
                onClose={onClose}
                hasUnsavedChanges={hasUnsavedChanges}
            >
                {children}
            </ModalContent>
        </ModalProvider>
    );
};

const ModalContent = ({
    onClose,
    hasUnsavedChanges,
    children,
}: {
    onClose?: () => void;
    hasUnsavedChanges: boolean;
    children: React.ReactNode;
}) => {
    const [showDiscardConfirm, setShowDiscardConfirm] = useState(false);

    const modalRef = useRef<HTMLDivElement>(null);
    const keepEditingBtnRef = useRef<HTMLButtonElement>(null);
    const discardBtnRef = useRef<HTMLButtonElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);

    const closeModal = useModalStore((state) => state.closeModal);

    const isOpen = useModalStore((state) => state.isOpen);

    const closeModalWithAnimation = useModalStore(
        (state) => state.closeModalWithAnimation,
    );

    const openModalWithAnimation = useModalStore(
        (state) => state.openModalWithAnimation,
    );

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

        const frameId = requestAnimationFrame(() => {
            const firstField = modalRef.current?.querySelector<HTMLElement>(
                'input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled])',
            );
            firstField?.focus();
        });

        return () => cancelAnimationFrame(frameId);
    }, [isOpen]);

    const forceClose = useCallback(() => {
        setShowDiscardConfirm(false);
        closeModalWithAnimation();
        triggerClose();
        onClose?.();
    }, [setShowDiscardConfirm, closeModalWithAnimation, triggerClose, onClose]);

    const attemptClose = useCallback(() => {
        if (hasUnsavedChanges) {
            previousFocusRef.current =
                document.activeElement as HTMLElement | null;
            setShowDiscardConfirm(true);
            return;
        }

        forceClose();
    }, [hasUnsavedChanges, forceClose]);

    const cancelDiscard = useCallback(() => {
        setShowDiscardConfirm(false);
        // Restore focus back to the input the user was editing
        requestAnimationFrame(() => {
            previousFocusRef.current?.focus();
        });
    }, []);

    useEffect(() => {
        if (showDiscardConfirm) {
            keepEditingBtnRef.current?.focus();
        }
    }, [showDiscardConfirm]);

    const handleConfirmKeyDown = (e: React.KeyboardEvent) => {
        if (e.key !== "Tab") return;

        const first = keepEditingBtnRef.current;
        const last = discardBtnRef.current;
        if (!first || !last) return;

        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    };

    useEffect(() => {
        if (activeModal === modalName && !isOpen) {
            openModalWithAnimation();
        }
    }, [activeModal, modalName, isOpen, openModalWithAnimation]);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                if (showDiscardConfirm) {
                    setShowDiscardConfirm(false);
                } else {
                    attemptClose();
                }
            }
        };

        const handlePopstate = () => {
            console.log("pop!");
            closeModal();
            triggerClose();
            onClose?.();
        };

        document.addEventListener("keydown", handleKeyDown);
        window.addEventListener("popstate", handlePopstate);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("popstate", handlePopstate);
        };
    }, [
        isOpen,
        showDiscardConfirm,
        closeModal,
        closeModalWithAnimation,
        onClose,
        triggerClose,
        modalName,
        attemptClose,
    ]);

    useEffect(() => {
        if (!isOpen || !hasUnsavedChanges) return;

        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            e.preventDefault();
        };

        window.addEventListener("beforeunload", handleBeforeUnload);
        return () => {
            window.removeEventListener("beforeunload", handleBeforeUnload);
        };
    }, [isOpen, hasUnsavedChanges]);

    useEffect(() => {
        return () => {
            if (useModalTrigger.getState().activeModal === modalName) {
                triggerClose();
            }
        };
    }, [modalName, triggerClose]);

    return (
        <div
            ref={modalRef}
            className={`add-budget-modal${modalAnimationState === "opening" ? " add-budget-modal--open" : ""}${modalAnimationState === "closing" ? " add-budget-modal--close" : ""}`}
            onAnimationEnd={() => onModalAnimationEnd()}
        >
            <button
                className="icon add-budget-modal__icon-close"
                type="button"
                onClick={attemptClose}
            >
                <XIcon size={24} />
            </button>

            {children}

            <ConfirmDiscardComponent
                showDiscardConfirm={showDiscardConfirm}
                forceClose={forceClose}
                cancelDiscard={cancelDiscard}
                handleConfirmKeyDown={handleConfirmKeyDown}
                discardBtnRef={discardBtnRef}
                keepEditingBtnRef={keepEditingBtnRef}
            />
        </div>
    );
};

const ConfirmDiscardComponent = ({
    showDiscardConfirm,
    forceClose,
    cancelDiscard,
    handleConfirmKeyDown,
    keepEditingBtnRef,
    discardBtnRef,
}: {
    showDiscardConfirm: boolean;
    forceClose: () => void;
    cancelDiscard: () => void;
    handleConfirmKeyDown: (e: React.KeyboardEvent<Element>) => void;
    keepEditingBtnRef: React.Ref<HTMLButtonElement | null>;
    discardBtnRef: React.Ref<HTMLButtonElement | null>;
}) => {
    if (!showDiscardConfirm) return null;

    return (
        <div
            className="add-budget-modal__confirm-overlay"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="discard-confirm-title"
            onKeyDown={handleConfirmKeyDown}
        >
            <div className="add-budget-modal__confirm-box">
                <p id="discard-confirm-title">Discard unsaved changes?</p>
                <div className="add-budget-modal__confirm-actions">
                    <button
                        ref={keepEditingBtnRef}
                        className="btn btn-primary"
                        type="button"
                        onClick={cancelDiscard}
                    >
                        Keep editing
                    </button>
                    <button
                        ref={discardBtnRef}
                        className="btn btn-primary"
                        type="button"
                        onClick={forceClose}
                    >
                        Discard
                    </button>
                </div>
            </div>
        </div>
    );
};
