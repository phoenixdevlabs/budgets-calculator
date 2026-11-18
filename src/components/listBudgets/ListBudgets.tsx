"use client";

import "./listBudgets.scss";
import { useBudgetStore } from "@/store/budgetStore";
import { Menu } from "./Menu";
import { Sidebar } from "./Sidebar";
import { useEffect, useMemo } from "react";
import { useUserStore } from "@/store/userStore";
import { Budget } from "@/types";

export const ListBudgets = () => {
    const { hasHydrated } = useBudgetStore();

    useSelectedBudget();

    if (!hasHydrated) {
        return null;
    }

    return (
        <>
            {/* Menu: This is the view on small screens (<= 850px) Shown as a sliding menu... */}
            <Menu />

            {/* Sidebar: This is the view on large screens (> 851px) Shown as a collapsable sidebar... */}
            <Sidebar />
        </>
    );
};

const useSelectedBudget = () => {
    const { budgets, setSelectedBudget } = useBudgetStore();
    const { user } = useUserStore();

    const userBudgets = useMemo(
        () => budgets.filter((budget: Budget) => budget.userId === user?.id),
        [budgets, user?.id],
    );

    useEffect(() => {
        if (userBudgets.length === 0) {
            setSelectedBudget(null);
        }
    }, [setSelectedBudget, userBudgets.length]);
};
