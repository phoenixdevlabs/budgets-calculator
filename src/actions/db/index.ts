"use server";

import { budgetItemConfigurations, budgetItems, budgets } from "@/db/schema";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const client = postgres(process.env.DATABASE_URL!, { prepare: false });
const db = drizzle({ client });

/* Budget Operations */
export const createBudget = async (budget: typeof budgets.$inferInsert) => {
    const result = await db.insert(budgets).values(budget).returning();
    return result[0];
};

export const getBudgetsByUserId = async (userId: string) => {
    const result = await db
        .select()
        .from(budgets)
        .where(eq(budgets.userId, userId));
    return result;
};

export const getBudgetById = async (id: number) => {
    const result = await db
        .select({
            id: budgets.id,
            userId: budgets.userId,
            date_added: budgets.date_added,
            name: budgets.name,
            description: budgets.description,
            reference: budgets.reference,
        })
        .from(budgets)
        .where(eq(budgets.id, id));
    return result[0];
};

export const updateBudget = async (
    id: number,
    budget: Partial<typeof budgets.$inferInsert>,
) => {
    const result = await db
        .update(budgets)
        .set(budget)
        .where(eq(budgets.id, id))
        .returning();
    return result[0];
};

export const deleteBudget = async (id: number) => {
    const result = await db
        .delete(budgets)
        .where(eq(budgets.id, id))
        .returning();
    return result[0];
};

/* Budget Item Operations */
export const createBudgetItem = async (
    budgetItem: typeof budgetItems.$inferInsert,
) => {
    const result = await db.insert(budgetItems).values(budgetItem).returning();
    return result[0];
};

export const getBudgetItemsByUserId = async (userId: string) => {
    const result = await db
        .select()
        .from(budgetItems)
        .where(eq(budgetItems.userId, userId));
    return result;
};

export const getBudgetItemsByBudgetId = async (budgetId: number) => {
    const result = await db
        .select()
        .from(budgetItems)
        .where(eq(budgetItems.budgetId, budgetId));
    return result;
};

export const getBudgetItemById = async (id: number) => {
    const result = await db
        .select()
        .from(budgetItems)
        .where(eq(budgetItems.id, id));
    return result[0];
};

export const updateBudgetItem = async (
    id: number,
    budgetItem: Partial<typeof budgetItems.$inferInsert>,
) => {
    const result = await db
        .update(budgetItems)
        .set(budgetItem)
        .where(eq(budgetItems.id, id))
        .returning();
    return result[0];
};

export const deleteBudgetItem = async (id: number) => {
    const result = await db
        .delete(budgetItems)
        .where(eq(budgetItems.id, id))
        .returning();
    return result[0];
};

/* Budget Item Configuration Operations */
export const createBudgetItemConfiguration = async (
    budgetItemConfiguration: typeof budgetItemConfigurations.$inferInsert,
) => {
    const result = await db
        .insert(budgetItemConfigurations)
        .values(budgetItemConfiguration)
        .returning();
    return result[0];
};

export const getBudgetItemConfigurationsByUserId = async (userId: string) => {
    const result = await db
        .select()
        .from(budgetItemConfigurations)
        .where(eq(budgetItemConfigurations.userId, userId));
    return result;
};

export const getBudgetItemConfigurationById = async (id: number) => {
    const result = await db
        .select()
        .from(budgetItemConfigurations)
        .where(eq(budgetItemConfigurations.id, id));
    return result[0];
};

export const updateBudgetItemConfiguration = async (
    id: number,
    budgetItemConfiguration: Partial<
        typeof budgetItemConfigurations.$inferInsert
    >,
) => {
    const result = await db
        .update(budgetItemConfigurations)
        .set(budgetItemConfiguration)
        .where(eq(budgetItemConfigurations.id, id))
        .returning();
    return result[0];
};

export const deleteBudgetItemConfiguration = async (id: number) => {
    const result = await db
        .delete(budgetItemConfigurations)
        .where(eq(budgetItemConfigurations.id, id))
        .returning();
    return result[0];
};
