"use server";

import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { revalidatePath, unstable_cache } from "next/cache";
import { budgetItemConfigurations, budgetItems, budgets } from "@/db/schema";
import { Budget, BudgetItem, BudgetItemConfiguration, NewBudget, NewBudgetItem, NewBudgetItemCOnfiguration, UpdateBudget, UpdateBudgetItem, UpdateBudgetItemConfiguration } from "@/types";

const client = postgres(process.env.DATABASE_URL!, { prepare: false });
const db = drizzle({ client });

/* Budget Operations */
export const createBudget = async (budget: NewBudget) => {
    const result = await db.insert(budgets).values(budget).returning();
    revalidatePath("/budgets");
    revalidatePath(`/budgets/${result[0].id}`);
    return result[0] as Budget;
};

export const getBudgetsByUserId = unstable_cache(async (userId: string) => {
    const result = await db
        .select()
        .from(budgets)
        .where(eq(budgets.userId, userId));
    return result as Budget[];
});

export const getBudgetById = unstable_cache(async (id: number) => {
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
    return result[0] as Budget;
});

export const updateBudget = async (
    id: number,
    budget: UpdateBudget,
) => {
    const result = await db
        .update(budgets)
        .set(budget)
        .where(eq(budgets.id, id))
        .returning();

    revalidatePath("/budgets");
    revalidatePath(`/budgets/${result[0].id}`);

    return result[0] as Budget;
};

export const deleteBudget = async (id: number) => {
    const result = await db
        .delete(budgets)
        .where(eq(budgets.id, id))
        .returning();

    revalidatePath("/budgets");
    revalidatePath(`/budgets/${result[0].id}`);

    return result[0] as Budget;
};

/* Budget Item Operations */
export const createBudgetItem = async (
    budgetItem: NewBudgetItem,
) => {
    const result = await db.insert(budgetItems).values(budgetItem).returning();
    revalidatePath("/budgets");
    revalidatePath(`/budgets/${result[0].budgetId}`);
    return result[0] as BudgetItem;
};

export const getBudgetItemsByUserId = unstable_cache(async (userId: string) => {
    const result = await db
        .select()
        .from(budgetItems)
        .where(eq(budgetItems.userId, userId));
    return result as BudgetItem[];
});

export const getBudgetItemsByBudgetId = unstable_cache(
    async (budgetId: number) => {
        const result = await db
            .select()
            .from(budgetItems)
            .where(eq(budgetItems.budgetId, budgetId));
        return result as BudgetItem[];
    },
);

export const getBudgetItemById = unstable_cache(async (id: number) => {
    const result = await db
        .select()
        .from(budgetItems)
        .where(eq(budgetItems.id, id));
    return result[0] as BudgetItem;
});

export const updateBudgetItem = async (
    id: number,
    budgetItem: UpdateBudgetItem,
) => {
    const result = await db
        .update(budgetItems)
        .set(budgetItem)
        .where(eq(budgetItems.id, id))
        .returning();
    return result[0] as BudgetItem;
};

export const deleteBudgetItem = async (id: number) => {
    const result = await db
        .delete(budgetItems)
        .where(eq(budgetItems.id, id))
        .returning();
    return result[0] as BudgetItem;
};

/* Budget Item Configuration Operations */
export const createBudgetItemConfiguration = async (
    budgetItemConfiguration: NewBudgetItemCOnfiguration,
) => {
    const result = await db
        .insert(budgetItemConfigurations)
        .values(budgetItemConfiguration)
        .returning();
    return result[0] as BudgetItemConfiguration;
};

export const getBudgetItemConfigurationsByUserId = unstable_cache(
    async (userId: string) => {
        const result = await db
            .select()
            .from(budgetItemConfigurations)
            .where(eq(budgetItemConfigurations.userId, userId));
        return result as BudgetItemConfiguration[];
    },
);

export const getBudgetItemConfigurationById = unstable_cache(
    async (id: number) => {
        const result = await db
            .select()
            .from(budgetItemConfigurations)
            .where(eq(budgetItemConfigurations.id, id));
        return result[0] as BudgetItemConfiguration;
    },
);

export const updateBudgetItemConfiguration = async (
    id: number,
    budgetItemConfiguration: UpdateBudgetItemConfiguration,
) => {
    const result = await db
        .update(budgetItemConfigurations)
        .set(budgetItemConfiguration)
        .where(eq(budgetItemConfigurations.id, id))
        .returning();
    return result[0] as BudgetItemConfiguration;
};

export const deleteBudgetItemConfiguration = async (id: number) => {
    const result = await db
        .delete(budgetItemConfigurations)
        .where(eq(budgetItemConfigurations.id, id))
        .returning();
    return result[0] as BudgetItemConfiguration;
};
