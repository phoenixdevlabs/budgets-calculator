"use client";

import "./budgetItemsList.scss";

import { BudgetItem } from "@/types";
import { formatCurrency } from "@/utils";
import { PenIcon, TrashIcon } from "@phosphor-icons/react";
import { deleteBudgetItem } from "@/actions/db";
import { EditBudgetItem } from "./EditBudgetItem";
import { BudgetItemCell } from "./BudgetItemCell";
import { useEditableBudgetStore } from "@/store/editableBudgetStore";

export const BudgetItemsList = ({
    budgetItems,
}: {
    budgetItems: BudgetItem[];
}) => {
    const { editableBudgetItem, setEditableBudgetItem } = useEditableBudgetStore();

    const renderList = () => {
        return budgetItems.map((budgetItem: BudgetItem) => {
            if (editableBudgetItem?.id === budgetItem.id) {
                return <EditBudgetItem key={budgetItem.id} item={budgetItem} />;
            }

            return (
                <li key={budgetItem.id} className="budget-item">
                    <div className="budget-item__cells">
                        <BudgetItemCell>
                            <div>{budgetItem.name}</div>
                        </BudgetItemCell>
                        <BudgetItemCell>
                            <div>{formatCurrency(budgetItem.value)}</div>
                        </BudgetItemCell>
                        <BudgetItemCell>
                            <div>{budgetItem.category}</div>
                        </BudgetItemCell>
                    </div>
                    <div className="budget-item__actions">
                        <button
                            className="icon budget-item__icon"
                            onClick={() => setEditableBudgetItem(budgetItem)}
                        >
                            <PenIcon size={20} />
                        </button>
                        <button
                            className="icon budget-item__icon"
                            onClick={async () => {
                                if (
                                    window.confirm(
                                        "Are you sure you want to delete this item?",
                                    ) &&
                                    budgetItem.id
                                ) {
                                    const response = await deleteBudgetItem(
                                        budgetItem.id,
                                    );
                                    if (response) {
                                        console.log(response);
                                    }
                                }
                            }}
                        >
                            <TrashIcon size={20} />
                        </button>
                    </div>
                </li>
            );
        });
    };

    return <ul className="list-budget-items">{renderList()}</ul>;
};
