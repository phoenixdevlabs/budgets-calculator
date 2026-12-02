import "./page.scss";
import { getBudgetById, getBudgetItemsByBudgetId } from "@/actions/db";
import { BudgetHeader } from "../_components/BudgetHeader";
import { AddBudgetItem } from "../_components/AddBudgetItem";
import { BudgetItemsList } from "../_components/BudgetItemsList";

export default async function BudgetPage({
    params,
}: {
    params: Promise<{ budgetId: string }>;
}) {
    const { budgetId } = await params;

    const budgetItems = await getBudgetItemsByBudgetId(Number(budgetId));
    const budget = await getBudgetById(Number(budgetId));

    return (
        <div className="budget-page">
            <BudgetHeader
                budgetId={Number(budgetId)}
                budgetName={budget.name}
            />

            <BudgetItemsList budgetItems={budgetItems} />

            <AddBudgetItem budgetId={Number(budgetId)} />
        </div>
    );
}
