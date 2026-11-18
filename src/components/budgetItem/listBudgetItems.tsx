import "./listBudgetItems.scss";
import { useBudgetStore } from "@/store/budgetStore";
import { BudgetItem } from "@/types";
import { EditBudgetItem } from "./EditBudgetItem";
import { BudgetItemCell } from "../budgetItemCell/BudgetItemCell";
import { formatCurrency } from "@/utils";
import { PenIcon, TrashIcon } from "@phosphor-icons/react";
import { deleteBudgetItem } from "@/actions/db";

export const ListBudgetItems = () => {
    const {
        selectedBudget,
        budgetItems,
        removeBudgetItem,
        editableBudgetItem,
        setEditableBudgetItem,
    } = useBudgetStore();

    const renderList = () => {
        if (
            budgetItems.filter((item) => item.budgetId === selectedBudget?.id)
                .length === 0
        ) {
            return (
                <div className="no-budget-items">
                    <p>Enter your first item below</p>
                </div>
            );
        }

        return budgetItems.map((budgetItem: BudgetItem) => {
            if (budgetItem.budgetId === selectedBudget?.id) {
                if (editableBudgetItem?.id === budgetItem.id) {
                    return (
                        <EditBudgetItem key={budgetItem.id} item={budgetItem} />
                    );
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
                                onClick={() =>
                                    setEditableBudgetItem(budgetItem)
                                }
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
                                            removeBudgetItem(budgetItem.id);
                                        }
                                    }
                                }}
                            >
                                <TrashIcon size={20} />
                            </button>
                        </div>
                    </li>
                );
            }
        });
    };

    return <ul className="list-budget-items">{renderList()}</ul>;
};
