import { MainBudgetComponent } from "@/app/budgets/MainBudgetComponent";
import { AddBudgetArea } from "@/components/budget/addBudgetArea";
import { AddBudgetItemConfigurationArea } from "@/components/budgetItemConfiguration/AddBudgetItemConfigurationArea";

export default async function BudgetPage() {
    return (
        <>
            <MainBudgetComponent />
            <AddBudgetArea /> {/* Modal  */}
            <AddBudgetItemConfigurationArea /> {/* Modal */}
        </>
    );
}
