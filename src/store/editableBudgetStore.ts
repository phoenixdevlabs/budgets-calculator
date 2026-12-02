import { create } from "zustand";
import { BudgetItem } from "@/types";

interface EditableBudgetState {
    editableBudgetItem: BudgetItem | null;
    setEditableBudgetItem: (budgetItem: BudgetItem) => void;
    resetEditableBudgetItem: () => void;
}

export const useEditableBudgetStore = create<EditableBudgetState>((set) => ({
    editableBudgetItem: null,
    setEditableBudgetItem: (budgetItem: BudgetItem) =>
        set(() => ({
            editableBudgetItem: budgetItem,
        })),
    resetEditableBudgetItem: () =>
        set(() => ({
            editableBudgetItem: null,
        })),
}));
