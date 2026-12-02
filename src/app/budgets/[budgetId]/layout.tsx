import "./layout.scss";
import { cookies } from "next/headers";
import { Sidebar } from "../_components/Sidebar";
import { SmallScreenBudgetsMenu } from "../_components/SmallScreenBudgetsMenu";
import { getBudgetsByUserId } from "@/actions/db";
import { getLoggedUser } from "@/actions/auth";

export default async function BudgetPageLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const cookieStore = await cookies();
    const collapsedCookie = cookieStore.get("sidebar-isCollapsed");

    const initialIsCollapsed = collapsedCookie
        ? collapsedCookie.value === "true"
        : true;

    const user = await getLoggedUser();

    if (!user) return null;

    const budgets = await getBudgetsByUserId(user.id);

    return (
        <div className="budget-page-layout">
            <SmallScreenBudgetsMenu />
            <Sidebar
                budgets={budgets}
                initialIsCollapsed={initialIsCollapsed}
            />
            {children}
        </div>
    );
}
