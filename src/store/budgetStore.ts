import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Budget, BudgetItem, BudgetItemConfiguration } from "@/types";

interface BudgetState {
    budgets: Budget[] | null;
    budgetItems: BudgetItem[] | null;
    selectedBudget: Budget | null;
    editableBudgetItem: BudgetItem | null;
    budgetItemConfigurations: BudgetItemConfiguration[] | null;
    hasHydrated: boolean;
    addBudget: (budget: Budget) => void;
    updateBudget: (updatedBudget: Budget) => void;
    removeBudget: (budgetId: number) => void;
    setBudgets: (budgets: Budget[]) => void;
    addBudgetItem: (budgetItem: BudgetItem) => void;
    updateBudgetItem: (updatedBudgetItem: BudgetItem) => void;
    removeBudgetItem: (budgetItemId: number) => void;
    setBudgetItems: (budgetItems: BudgetItem[]) => void;
    setSelectedBudget: (budget: Budget | null) => void;
    setEditableBudgetItem: (budgetItem: BudgetItem) => void;
    resetEditableBudgetItem: () => void;
    addBudgetItemConfiguration: (
        configuration: BudgetItemConfiguration,
    ) => void;
    editBudgetItemConfiguration: (
        updatedConfiguration: BudgetItemConfiguration,
    ) => void;
    removeBudgetItemConfiguration: (configurationId: number) => void;
    setBudgetItemConfigurations: (
        configurations: BudgetItemConfiguration[],
    ) => void;
    setHasHydrated: () => void;
}

export const useBudgetStore = create<BudgetState>()(
    persist(
        (set) => ({
            budgets: null,
            budgetItems: null,
            selectedBudget: null,
            editableBudgetItem: null,
            budgetItemConfigurations: null,
            hasHydrated: false,
            addBudget: (budget: Budget) =>
                set((state) => ({
                    budgets: [...(state.budgets ?? []), budget],
                })),
            setBudgets: (budgets: Budget[]) =>
                set(() => ({
                    budgets,
                })),
            updateBudget: (updatedBudget: Budget) =>
                set((state) => ({
                    budgets: [
                        ...(state.budgets ?? []).filter(
                            (budget) => budget.id !== updatedBudget.id,
                        ),
                        updatedBudget,
                    ],
                })),
            removeBudget: (budgetId: number) =>
                set((state) => ({
                    budgets: (state.budgets ?? []).filter(
                        (budget) => budget.id !== budgetId,
                    ),
                    budgetItems: (state.budgetItems ?? []).filter(
                        (item) => item.budgetId !== budgetId,
                    ),
                    selectedBudget:
                        state.selectedBudget?.id === budgetId
                            ? null
                            : state.selectedBudget,
                })),
            addBudgetItem: (budgetItem: BudgetItem) =>
                set((state) => ({
                    budgetItems: [...(state.budgetItems ?? []), budgetItem],
                })),
            setBudgetItems: (budgetItems: BudgetItem[]) =>
                set(() => ({
                    budgetItems,
                })),
            updateBudgetItem: (updatedBudgetItem: BudgetItem) =>
                set((state) => ({
                    budgetItems: (state.budgetItems ?? []).map((item) => {
                        if (item.id === updatedBudgetItem.id) {
                            return updatedBudgetItem;
                        }
                        return item;
                    }),
                })),
            removeBudgetItem: (budgetItemId: number) =>
                set((state) => ({
                    budgetItems: (state.budgetItems ?? []).filter(
                        (item) => item.id !== budgetItemId,
                    ),
                })),
            setSelectedBudget: (budget: Budget | null) =>
                set(() => ({
                    selectedBudget: budget,
                })),
            setEditableBudgetItem: (budgetItem: BudgetItem) =>
                set(() => ({
                    editableBudgetItem: budgetItem,
                })),
            resetEditableBudgetItem: () =>
                set(() => ({
                    editableBudgetItem: null,
                })),
            addBudgetItemConfiguration: (
                configuration: BudgetItemConfiguration,
            ) =>
                set((state) => ({
                    budgetItemConfigurations: [
                        ...(state.budgetItemConfigurations ?? []),
                        configuration,
                    ],
                })),
            editBudgetItemConfiguration: (
                updatedConfiguration: BudgetItemConfiguration,
            ) =>
                set((state) => ({
                    budgetItemConfigurations:
                        (state.budgetItemConfigurations ?? []).map((config) => {
                            if (config.id === updatedConfiguration.id) {
                                return updatedConfiguration;
                            }
                            return config;
                        }),
                })),
            removeBudgetItemConfiguration: (configurationId: number) =>
                set((state) => ({
                    budgetItemConfigurations:
                        (state.budgetItemConfigurations ?? []).filter(
                            (config) => config.id !== configurationId,
                        ),
                })),
            setBudgetItemConfigurations: (
                configurations: BudgetItemConfiguration[],
            ) =>
                set(() => ({
                    budgetItemConfigurations: configurations,
                })),

            setHasHydrated: () =>
                set(() => ({
                    hasHydrated: true,
                })),
        }),
        {
            name: "budget-storage",
            onRehydrateStorage: () => (state) => {
                console.log("rehydrated");

                state?.setHasHydrated();
            },
        },
    ),
);

/* Seletores */
export const selectBudgetTotal = (state: BudgetState) => {
    const selectedBudgetId = state.selectedBudget?.id;
    if (!selectedBudgetId) return 0;

    return (state.budgetItems ?? []).reduce((acc, budgetItem) => {
        if (budgetItem.budgetId !== selectedBudgetId) return acc;

        return budgetItem.category === "income"
            ? acc + budgetItem.value
            : acc - budgetItem.value;
    }, 0);
};

export const selectBudgetTotalizationsArray = (state: BudgetState) => {
    const values = (state.budgetItems ?? []).reduce<Record<number | string, number>>(
        (acc, item) => {
            acc[item.budgetId] = (acc[item.budgetId] || 0) + item.value;

            return acc;
        },
        {},
    );

    return (state.budgets ?? []).map((budget) => ({
        key: budget.id,
        name: budget.name,
        value: values[budget.id],
    }));
};

export const getBudgetName = (budgetId: number) => (state: BudgetState) => {
    const budget = (state.budgets ?? []).find((budget) => budget.id === budgetId);
    if (budget && budget.name) {
        return budget.name;
    }

    return null;
};
