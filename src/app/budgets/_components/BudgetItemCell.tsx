import "./budgetItemCell.scss";

export const BudgetItemCell = ({children}:{children: React.ReactNode}) => {
    return (
        <div className="budget-item-cell">
            {children}
        </div>
    );
}