"use client";

import "./budgetHeader.scss";
import { CheckIcon, PenIcon, TrashIcon } from "@phosphor-icons/react";
import { startTransition, useTransition, useEffect, useRef, useState } from "react";
import { useActionState } from "react";
import { updateBudgetName, deleteBudgetById } from "../_actions";
import { InlineLoader } from "@/commonComponents/Loaders/Loader";

export const BudgetHeader = ({
    budgetId,
    budgetName,
}: {
    budgetId: number;
    budgetName: string | null;
}) => {
    const [isUpdatingbudgetName, setIsUpdatingBudgetName] =
        useState<boolean>(false);

    const budgetNameRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const resetBudgetNameEdit = () => {
            setIsUpdatingBudgetName(false);
        };

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                resetBudgetNameEdit();
            }
        };

        const onDocumentBodyClick = (e: MouseEvent) => {
            const currentBudgetNameRef = budgetNameRef.current;

            if (
                currentBudgetNameRef &&
                currentBudgetNameRef.contains(e.target as Node)
            ) {
                return;
            }

            resetBudgetNameEdit();
        };

        window.addEventListener("keydown", onKeyDown);
        document.body.addEventListener("mousedown", onDocumentBodyClick);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
            document.body.removeEventListener("mousedown", onDocumentBodyClick);
        };
    }, []);

    const [isPendingDelete, startDeleteTransition] = useTransition();

    const [state, action, isPending] = useActionState(updateBudgetName, {
        error: "",
        message: "",
    });

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        if (budgetId) {
            formData.append("budgetId", budgetId.toString());

            startTransition(() => {
                action(formData);
                setIsUpdatingBudgetName(false);
            });
        }
    };

    const handleDelete = () => {

        if (budgetId) {
            startDeleteTransition(() => {
                deleteBudgetById(budgetId);
            });
        }
    };

    return (
        <div
            className={
                isUpdatingbudgetName
                    ? "view-budget__header view-budget__header--isUpdating"
                    : "view-budget__header"
            }
        >
            {isUpdatingbudgetName ? (
                <>
                    <div
                        className="view-budget__header__update-name"
                        ref={budgetNameRef}
                    >
                        <form
                            onSubmit={handleSubmit}
                            id="update-budget-name-form"
                        >
                            <input
                                type="text"
                                name="budgetName"
                                id="budgetName"
                                autoFocus
                                defaultValue={budgetName ?? ""}
                                disabled={isPending}
                            />
                        </form>
                        {isPending && <InlineLoader />}
                        <div className="view-budget__header__actions">
                            <button
                                className="icon view-budget__header__actions__save-icon"
                                type="submit"
                                form="update-budget-name-form"
                            >
                                <CheckIcon />
                            </button>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <div className="view-budget__header__name">
                        <button
                            className="view-budget__header__name__button"
                            onClick={() => setIsUpdatingBudgetName(true)}
                        >
                            {budgetName}
                        </button>
                        <ErrorComponent state={state} />
                        {isPendingDelete && <InlineLoader />}
                    </div>
                </>
            )}

            {!isUpdatingbudgetName && (
                <div className="view-budget__header__actions">
                    <button
                        className="icon view-budget__header__actions__edit-icon"
                        onClick={() =>
                            setIsUpdatingBudgetName(!isUpdatingbudgetName)
                        }
                    >
                        <PenIcon />
                    </button>
                    <button
                        className="icon view-budget__header__actions__delete-icon"
                        onClick={handleDelete}
                    >
                        <TrashIcon />
                    </button>
                </div>
            )}
        </div>
    );
};

const ErrorComponent = ({
    state,
}: {
    state: { error: string; message: string };
}) => {
    if (state.error) {
        return (
            <div className="error-message">
                <b className="error-message__title">{state.error}:</b>
                <p className="error-message__description">{state.message}</p>
            </div>
        );
    }
    return null;
};
