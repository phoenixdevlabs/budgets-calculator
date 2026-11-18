"use client";

import "./addBudgetItem.scss";
import { BudgetItem } from "@/types";
import { SubmitEvent, useCallback, useEffect, useRef, useState } from "react";
import { useBudgetStore } from "@/store/budgetStore";
import { PlusIcon, XIcon } from "@phosphor-icons/react";
import { BudgetItemCell } from "../budgetItemCell/BudgetItemCell";
import { cleanupValue, formatCurrency } from "@/utils";
import {
    createBudgetItem,
    createBudgetItemConfiguration,
    updateBudgetItem,
} from "@/actions/db";
import { useUserStore } from "@/store/userStore";

export const AddBudgetItem = () => {
    const { selectedBudget } = useBudgetStore();
    const { user } = useUserStore();

    const [budgetItem, setBudgetItem] = useState<
        Partial<BudgetItem> | undefined
    >(undefined);

    const [isAddingBudgetItem, setIsAddingBudgetItem] =
        useState<boolean>(false);

    const [isInstallment, setIsInstallment] = useState<boolean>(false);

    const [installmentBudgetDueDates, setInstallmentBudgetDueDates] = useState<{
        startDate: Date | null;
        endDate: Date | null;
    }>({
        startDate: null,
        endDate: null,
    });

    const containerRef = useRef<HTMLDivElement>(null);

    const reset = useCallback(() => {
        setBudgetItem({
            name: null,
            value: 0,
        });
    }, []);

    useEffect(() => {
        const dismiss = () => {
            setIsAddingBudgetItem(false);
            reset();
        };

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                dismiss();
            }
        };

        const onMouseDown = (e: MouseEvent) => {
            const currentContainer = containerRef.current;

            if (
                currentContainer &&
                currentContainer.contains(e.target as Node)
            ) {
                return;
            }

            dismiss();
        };

        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("mousedown", onMouseDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("mousedown", onMouseDown);
        };
    }, [reset]);

    const onSubmit = useCallback(
        async (e: SubmitEvent) => {
            e.preventDefault();

            if (!selectedBudget || !budgetItem || budgetItem.name === "") {
                return;
            }

            if (user) {
                /* Save to database */

                /*  Need to create a budgetItemConfiguration and save the budgetItemConfiguration to the database;
                        a. The important information is if it is a recurring item or not, and the start and end dates;
                        b. The budgetItemConfiguration will be used to determine how to display the budgetItem in the future;
                        c. Return the budgetItemConfigurationId to pass to the next step;
                */

                const newBudgetItem = await createBudgetItem({
                    userId: user.id,
                    budgetId: selectedBudget.id,
                    budgetItemConfigurationId: undefined, // This will be updated after the budgetItemConfiguration is created
                    name: budgetItem.name,
                    value: budgetItem?.value || 0,
                    category: budgetItem?.category || "expense",
                    date_added: budgetItem?.date_added || new Date(),
                });

                const configuration = await createBudgetItemConfiguration({
                    budgetId: selectedBudget.id,
                    userId: user.id,
                    budgetItemId: newBudgetItem.id,
                    date_added: new Date(),
                    start_date:
                        installmentBudgetDueDates.startDate || new Date(),
                    end_date: installmentBudgetDueDates.endDate || undefined, // Set this if you have an end date
                });

                if (newBudgetItem) {
                    const updatedBudgetItem = await updateBudgetItem(
                        newBudgetItem.id,
                        {
                            budgetItemConfigurationId: configuration.id,
                        },
                    );

                    /* Add to store */
                    useBudgetStore
                        .getState()
                        .addBudgetItem({ ...updatedBudgetItem });

                    /* Add the budgetItemConfiguration to the store */
                    useBudgetStore
                        .getState()
                        .addBudgetItemConfiguration({ ...configuration });
                }

                setBudgetItem(undefined);
                setIsInstallment(false);
                setInstallmentBudgetDueDates({
                    startDate: null,
                    endDate: null,
                });

                setIsAddingBudgetItem(false);
            }
        },
        [budgetItem, selectedBudget, user, installmentBudgetDueDates],
    );

    if (!isAddingBudgetItem) {
        return (
            <div className="icon-area">
                <button
                    className="add-budget-item__plus-icon"
                    onClick={() => {
                        setIsAddingBudgetItem(!isAddingBudgetItem);
                    }}
                >
                    <PlusIcon />
                </button>
            </div>
        );
    } else {
        return (
            <div className="add-budget-item" ref={containerRef}>
                <button
                    className="add-budget-item__close-icon"
                    onClick={() => {
                        setIsAddingBudgetItem(false);
                        setIsInstallment(false);
                    }}
                >
                    <XIcon size={18} weight="bold" />
                </button>

                <p>Add a new item</p>
                <form
                    id="add-budget-item-form"
                    onSubmit={onSubmit}
                    className="add-budget-item-form"
                >
                    <div className="add-budget-item-form--default">
                        <div className="add-budget-item-form__cells">
                            <BudgetItemCell>
                                <label
                                    htmlFor="name"
                                    aria-label="Name"
                                    aria-hidden="true"
                                >
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={budgetItem?.name || ""}
                                    autoFocus
                                    onChange={(e) =>
                                        setBudgetItem({
                                            ...budgetItem,
                                            name: e.target.value,
                                        })
                                    }
                                />
                            </BudgetItemCell>
                            <BudgetItemCell>
                                <label
                                    htmlFor="value"
                                    aria-label="Value"
                                    aria-hidden="true"
                                >
                                    Value
                                </label>
                                <input
                                    type="text"
                                    id="value"
                                    name="value"
                                    value={formatCurrency(
                                        budgetItem?.value || 0,
                                    )}
                                    onChange={(e) => {
                                        const baseValue = cleanupValue(
                                            e.target.value,
                                        );

                                        setBudgetItem({
                                            ...budgetItem,
                                            value:
                                                baseValue === ""
                                                    ? 0
                                                    : parseInt(baseValue, 10),
                                        });
                                    }}
                                />
                            </BudgetItemCell>
                            <BudgetItemCell>
                                <label
                                    htmlFor="category"
                                    aria-label="Category"
                                    aria-hidden="true"
                                >
                                    Category
                                </label>
                                <select
                                    id="category"
                                    name="category"
                                    value={budgetItem?.category || "expense"}
                                    onChange={(e) =>
                                        setBudgetItem({
                                            ...budgetItem,
                                            category: e.target.value as
                                                | "income"
                                                | "expense",
                                        })
                                    }
                                >
                                    <option value="income">Income</option>
                                    <option value="expense">Expense</option>
                                </select>
                            </BudgetItemCell>
                        </div>
                        <div className="add-budget-item-form__actions">
                            <button
                                type="submit"
                                form="add-budget-item-form"
                                className="button add-budget-item__button"
                                disabled={budgetItem?.name === ""}
                            >
                                {/* <PlusIcon weight="bold" /> */}
                                Add
                            </button>
                        </div>
                    </div>
                    <div className="add-budget-item__installment">
                        <div className="add-budget-item__installment__checkbox">
                            <label
                                htmlFor="is-installment"
                                aria-label="Is Installment"
                                aria-hidden="true"
                            >
                                Is Installment
                            </label>
                            <input
                                type="checkbox"
                                id="is-installment"
                                name="is-installment"
                                checked={isInstallment}
                                onChange={(e) =>
                                    setIsInstallment(e.target.checked)
                                }
                            />
                        </div>

                        {isInstallment && (
                            <div className="add-budget-item__installment__dates">
                                <div className="add-budget-item__installment__date">
                                    <label htmlFor="start-date">
                                        Start Date
                                    </label>
                                    <input
                                        type="date"
                                        id="start-date"
                                        name="start-date"
                                        value={
                                            installmentBudgetDueDates.startDate
                                                ? installmentBudgetDueDates.startDate
                                                      .toISOString()
                                                      .split("T")[0]
                                                : ""
                                        }
                                        onChange={(e) =>
                                            setInstallmentBudgetDueDates({
                                                ...installmentBudgetDueDates,
                                                startDate: e.target.value
                                                    ? new Date(e.target.value)
                                                    : null,
                                            })
                                        }
                                    />
                                </div>
                                <div className="add-budget-item__installment__date">
                                    <label htmlFor="end-date">End Date</label>
                                    <input
                                        type="date"
                                        id="end-date"
                                        name="end-date"
                                        value={
                                            installmentBudgetDueDates.endDate
                                                ? installmentBudgetDueDates.endDate
                                                      .toISOString()
                                                      .split("T")[0]
                                                : ""
                                        }
                                        onChange={(e) =>
                                            setInstallmentBudgetDueDates({
                                                ...installmentBudgetDueDates,
                                                endDate: e.target.value
                                                    ? new Date(e.target.value)
                                                    : null,
                                            })
                                        }
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </form>
            </div>
        );
    }
};
