"use client";

import "./budgetsList.scss";
import { Budget } from "@/types";
import { month } from "@/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const BudgetsList = ({ budgets }: { budgets: Budget[] }) => {
    const pathname = usePathname();

    const renderLink = (budget: Budget) => {
        return (
            <span>
                {budget.name} | {month(new Date(budget.date_added).getMonth())}-
                {new Date(budget.date_added).getFullYear()}
            </span>
        );
    };

    return (
        <ul className="budgets-list">
            {budgets.map((budget: Budget) => {
                if (pathname === `/budgets/${budget.id}`) {
                    return (
                        <li
                            key={budget.id}
                            className={
                                "budgets-list__item budgets-list__item--selected"
                            }
                        >
                            <div className="btn btn-link">
                                {renderLink(budget)}
                            </div>
                        </li>
                    );
                }

                return (
                    <li key={budget.id} className={"budgets-list__item"}>
                        <Link
                            href={`/budgets/${budget.id}`}
                            className="btn btn-link"
                        >
                            {renderLink(budget)}
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
};
