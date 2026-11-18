import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DIRECT_DATABASE_URL!,
  },
  schemaFilter: ['public'],
  tablesFilter: ['budgets', 'budget_item_configurations', 'budget_items'],
});
