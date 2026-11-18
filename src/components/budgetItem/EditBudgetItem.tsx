import { BudgetItemCell } from "../budgetItemCell/BudgetItemCell";
import { CheckIcon } from "@phosphor-icons/react";
import { useBudgetStore } from "@/store/budgetStore";
import { SubmitEvent, useCallback, useEffect, useState } from "react";
import { BudgetItem } from "@/types";
import { cleanupValue, formatCurrency } from "@/utils";
import { useUserStore } from "@/store/userStore";
import { updateBudgetItem } from "@/actions/db";

export const EditBudgetItem = ({ item }: { item: BudgetItem }) => {
    const [budgetItem, setBudgetItem] = useState<Partial<BudgetItem>>(item);

    useEffect(() => {

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key.toLowerCase() === "escape") {
                useBudgetStore.getState().resetEditableBudgetItem();
            }
        }
        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        }
    }, []);
    const onBudgetItemEdit = useCallback(
        async (e: SubmitEvent) => {
            e.preventDefault();

            const user = useUserStore.getState().user;

            if (
                !budgetItem.id ||
                !user ||
                !budgetItem.name ||
                !budgetItem.category ||
                budgetItem.value === undefined
            ) {
                return;
            }

            /* Update database */
            const response = await updateBudgetItem(budgetItem.id, {
                name: budgetItem.name,
                value: budgetItem.value,
                category: budgetItem.category,
                date_updated: new Date(),
            });

            if (!response) {
                return;
            }

            useBudgetStore.getState().updateBudgetItem({ ...response });
            useBudgetStore.getState().resetEditableBudgetItem();
        },
        [budgetItem],
    );

    return (
        <div className="edit-budget-item">
            <form
                id="edit-budget-item-form"
                onSubmit={onBudgetItemEdit}
                className="budget-item-form"
            >
                <div className="budget-item-form__cells">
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
                            value={budgetItem.name || ""}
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
                            value={formatCurrency(budgetItem.value || 0)}
                            onChange={(e) => {
                                const baseValue = cleanupValue(e.target.value);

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
                            value={budgetItem.category}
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
                <div className="budget-item-form__actions">
                    <button
                        type="submit"
                        form="edit-budget-item-form"
                        className="icon"
                    >
                        <CheckIcon size={20} weight="bold" />
                    </button>
                </div>
            </form>
        </div>
    );
};
