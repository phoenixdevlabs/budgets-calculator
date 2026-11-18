# Monthly Budget - Draft

## Terminology

### Key Budget Components

- Income / Revenue: All money received, including salaries, interest, or business sales.

- Expenses: The money you spend. These fall into specific categories:

- Fixed Expenses: Costs that remain the same every month (e.g., rent, car payments).

- Variable Expenses: Costs that fluctuate based on usage or habits (e.g., groceries, entertainment).

- Discretionary Income: Money remaining after paying for necessities and fixed costs.
  
- Cash Flow: The total amount of money moving in and out of your accounts over a specific period.

### Essential Financial Metrics

- Surplus: A positive balance that occurs when your income exceeds your expenses

- Deficit: A negative balance that occurs when your expenses exceed your income.

- Assets: Items of value you own (e.g., cash, savings, property, investments).

- Liabilities: Debts or obligations you owe (e.g., credit card balances, mortgages).

### Budgeting Methods & Strategies

- Zero-Based Budgeting: An approach where every dollar of income is assigned to a specific category, investment, or savings goal, leaving your total income minus expenses at exactly $0.

- The 50/30/20 Rule: A popular framework that divides after-tax income into three buckets: 50% for needs (housing, bills), 30% for wants (dining out, hobbies), and 20% for savings and debt repayment.

#### Consultar

[https://www.intuit.com/blog/budgeting/include-budget/](https://www.intuit.com/blog/budgeting/include-budget/)

[https://tiller.com/budget-categories/](https://tiller.com/budget-categories/)

## Models

Comecemos com o modelo para o item de orçamento:

```typescript
type BudgetItem = {
    id: string;
    budgetId: string;
    category: "income" | "expense";
    description: string;
    start_date: Date;
    end_date: Date;
    recurrent: boolean;
    value: number;
    total_value: number;
    number_of_payments: number;
}
```

| Property | Type | Default | required |
| :-- | :--: | :--: | :--: |
| `id` | string | - | yes |
| `budgetId` | string | - | yes |
| `category` | "income" \| "expense" | - | yes |
| `description` | string | - | yes |
| `start_date` | Date | current date | no |
| `end_date` | Date | current date | no |
| `recurrent` | boolean | false | no |
| `value` | number | required | no |
| `total_value` | number | - | no |
| `number_of_payments` | number | 1 | no |

```typescript
type Budget = {
  id: string;
  date_added: Date;
  name: string;
  description: string;
  reference: string; // MMM-YYYY
}
```

## Libraries / Tools

- Day.js

  [https://day.js.org/docs/en/installation/installation](https://day.js.org/docs/en/installation/installation)
