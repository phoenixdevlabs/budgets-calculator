import { budgetItemConfigurations, budgetItems, budgets } from "@/db/schema";

export type Budget = typeof budgets.$inferSelect;
/* 
type Budget = {
 id: number;
 userId: string;
 date_added: Date;
 name: string | null;
 description: string | null;
 reference: string;
}
*/

export type  BudgetItem = typeof budgetItems.$inferSelect;
/* 
type BudgetItem = {
 id: number;
 userId: string;
 date_added: Date;
 name: string | null;
 description: string | null;
 budgetId: number;
 value: number;
 budgetItemConfigurationId: number | null;
 category: string;
 date_updated: Date | null;
}
*/

export type BudgetItemConfiguration = typeof budgetItemConfigurations.$inferSelect;
/* 
type BudgetItemConfiguration = {
 id: number;
 userId: string;
 date_added: Date;
 name: string | null;
 description: string | null;
 budgetId: number;
 value: number;
 start_date: Date;
 end_date: Date | null;
}
*/
