"use client";

import { createContext, useContext, useEffect } from "react";
import { type User } from "@supabase/supabase-js";
import { useUserStore } from "@/store/userStore";
import { getLoggedUser } from "@/actions/auth";
import {
    getBudgetItemConfigurationsByUserId,
    getBudgetItemsByUserId,
    getBudgetsByUserId,
} from "@/actions/db";
import { useBudgetStore } from "@/store/budgetStore";

type DataContextType = {
    user: User | null;
};

const Context = createContext<DataContextType>({ user: null });

export const DataContext = ({ children }: { children: React.ReactNode }) => {
    const { setUser } = useUserStore();

    useEffect(() => {
        getLoggedUser()
            .then(async (user) => {
                if (!user) {
                    setUser(null);
                    return;
                }

                setUser(user);

                const budgets = await getBudgetsByUserId(user.id);
                const budgetItems = await getBudgetItemsByUserId(user.id);
                const budgetItemConfigurations =
                    await getBudgetItemConfigurationsByUserId(user.id);

                if (budgets) {
                    useBudgetStore.getState().setBudgets(budgets);
                }

                if (budgetItems) {
                    useBudgetStore.getState().setBudgetItems(budgetItems);
                }

                if (budgetItemConfigurations) {
                    useBudgetStore.getState().setBudgetItemConfigurations(budgetItemConfigurations);
                }
            })
            .catch((err) => {
                console.log(err);
            });
    }, [setUser]);

    return (
        <Context.Provider value={{ user: useUserStore.getState().user }}>
            {children}
        </Context.Provider>
    );
};

export const useDataContext = () => useContext(Context);
