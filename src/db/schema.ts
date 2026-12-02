import { timestamp } from "drizzle-orm/cockroach-core";
import { integer, pgTable, text, varchar } from "drizzle-orm/pg-core";

export const budgets = pgTable("budgets", {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    userId: varchar("user_id", { length: 255 }).notNull(),
    date_added: timestamp("date_added", { mode: "date" }).notNull(),
    name: text("name").notNull(),
    description: text("description").notNull(),
    reference: timestamp("reference", { mode: "string" }).notNull(),
});

export const budgetItems = pgTable("budget_items", {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    userId: varchar("user_id", { length: 255 }).notNull(),
    budgetId: integer("budget_id")
        .notNull()
        .references(() => budgets.id, {
            onDelete: "cascade",
        }),
    budgetItemConfigurationId: integer("budget_item_configuration_id"),
    category: text("category").notNull(),
    name: text("name"),
    date_added: timestamp("date_added", { mode: "date" }).notNull(),
    date_updated: timestamp("date_updated", { mode: "date" }),
    value: integer("value").notNull(),
});

export const budgetItemConfigurations = pgTable("budget_item_configurations", {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    userId: varchar("user_id", { length: 255 }).notNull(),
    budgetId: integer("budget_id").notNull(),
    budgetItemId: integer("budget_item_id")
        .notNull()
        .references(() => budgetItems.id, {
            onDelete: "cascade",
        }),
    date_added: timestamp("date_added", { mode: "date" }).notNull(),
    start_date: timestamp("start_date", { mode: "date" }).notNull(),
    end_date: timestamp("end_date", { mode: "date" }),
});
