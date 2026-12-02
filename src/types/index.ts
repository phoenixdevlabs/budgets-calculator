import { budgetItemConfigurations, budgetItems, budgets } from "@/db/schema";

export type Budget = typeof budgets.$inferSelect;
export type BudgetItem = typeof budgetItems.$inferSelect;
export type BudgetItemConfiguration =
    typeof budgetItemConfigurations.$inferSelect;

export type NewBudget = typeof budgets.$inferInsert;
export type NewBudgetItem = typeof budgetItems.$inferInsert;
export type NewBudgetItemCOnfiguration =
    typeof budgetItemConfigurations.$inferInsert;

export type UpdateBudget = Partial<Omit<typeof budgets.$inferInsert, "userId">>;
export type UpdateBudgetItem = Partial<
    Omit<typeof budgetItems.$inferInsert, "userId">
>;
export type UpdateBudgetItemConfiguration = Partial<
    Omit<typeof budgetItemConfigurations.$inferInsert, "userId">
>;
