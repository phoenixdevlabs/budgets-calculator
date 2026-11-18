import "./budgetItemsTotal.scss";
import { formatCurrency } from "@/utils";
import { selectBudgetTotal, useBudgetStore } from "@/store/budgetStore";

export const BudgetItemsTotal = () => {
    const value = useBudgetStore(selectBudgetTotal); /* Usando aqui o seletor definido dentro da Store */

    return (
        <div className="budget-items-total">
            <p>Total: {formatCurrency(value)}</p>
        </div>
    );
};
