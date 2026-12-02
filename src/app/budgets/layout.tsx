import { AddBudgetArea } from "./_components/addBudgetArea";
import { AddBudgetItemConfigurationArea } from "./_components/AddBudgetItemConfigurationArea";
import "./layout.scss";

export default async function BudgetsPageLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="budgets-page-layout">
            {children}
            <AddBudgetArea /> {/* Modal  */}
            <AddBudgetItemConfigurationArea /> {/* Modal */}
        </div>
    );
}
