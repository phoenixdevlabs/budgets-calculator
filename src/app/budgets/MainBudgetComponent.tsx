"use client";

import "./mainBudgetsComponent.scss";
import { ListBudgets } from "@/components/listBudgets/ListBudgets";
import { ViewBudget } from "@/components/budget/ViewBudget";
import { useSidebarState } from "@/store/sidebarStore";
import { useBudgetStore } from "@/store/budgetStore";
import { SpinnerIcon } from "@phosphor-icons/react";

export const MainBudgetComponent = () => {
    const { hasHydrated } = useBudgetStore();
    const { isCollapsed, sidebarAnimationState, onSidebarAnimationEnd } =
        useSidebarState();

    if (!hasHydrated) {
        return (
            <div className="budgets budgets__loading">
                <div className="loading">
                    <div className="loading__spinnner">
                        <SpinnerIcon size={18} className="spinner" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className={
                isCollapsed
                    ? `budgets budgets__sidebar-collapsed ${sidebarAnimationState === "collapsing" ? "budgets__sidebar-collapsing" : ""}`
                    : `budgets budgets__sidebar-expanded ${sidebarAnimationState === "expanding" ? "budgets__sidebar-expanding" : ""}`
            }
            onAnimationEnd={onSidebarAnimationEnd}
        >
            <ListBudgets />
            <ViewBudget />
        </div>
    );
};


