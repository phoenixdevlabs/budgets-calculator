"use client";
import "./addBudgetModal.scss";
import { AddBudget } from "./AddBudget";
import { XIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Budget } from "@/types";
import { useModalStore } from "@/components/modal/ModalContext";

export const AddBudgetModal = () => {
    /* const {
        isOpen,
        closeModalWithAnimation,
        modalAnimationState,
        onModalAnimationEnd,
    } = useModalStore(); */

    const isOpen = useModalStore((state) => state.isOpen);
    const closeModalWithAnimation = useModalStore(
        (state) => state.closeModalWithAnimation,
    );
    const modalAnimationState = useModalStore(
        (state) => state.modalAnimationState,
    );
    const onModalAnimationEnd = useModalStore(
        (state) => state.onModalAnimationEnd,
    );

    const [budget, setBudget] = useState<Partial<Budget> | undefined>(undefined);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                closeModalWithAnimation();
            }
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, closeModalWithAnimation]);

    return (
        <div
            className={`add-budget-modal${modalAnimationState === "opening" ? " add-budget-modal--open" : ""}${modalAnimationState === "closing" ? " add-budget-modal--close" : ""}`}
            onAnimationEnd={() => onModalAnimationEnd()}
        >
            <button
                className="icon add-budget-modal__icon-close"
                onClick={() => {
                    closeModalWithAnimation();
                    setBudget(undefined);
                }}
            >
                <XIcon size={24} />
            </button>
            <AddBudget budget={budget} setBudget={setBudget} />
        </div>
    );
};
