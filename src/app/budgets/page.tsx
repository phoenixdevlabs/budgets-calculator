import "./page.scss";
import { BudgetsList } from "./_components/BudgetsList";
import { TriggerOpenAddBudgetModalButton } from "./_components/TriggerOpenAddBudgetModalButton";
import { getBudgetsByUserId } from "@/actions/db";
import { getLoggedUser } from "@/actions/auth";

export default async function BudgetsPage() {

    const user = await getLoggedUser();

    if (!user) return null;

    const budgets = await getBudgetsByUserId(user.id);

    return (
        <>
            <div className="budgets-page">
                <TriggerOpenAddBudgetModalButton />
                <BudgetsList budgets={budgets} />
            </div>
            
        </>
    );
}
