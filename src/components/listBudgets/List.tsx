import { useScreenStore } from "@/store/screenStore";
import "./list.scss";
import { useBudgetStore } from "@/store/budgetStore";
import { useMenuStore } from "@/store/menuStore";
import { useUserStore } from "@/store/userStore";
import { Budget } from "@/types";
import { month } from "@/utils";
import { useEffect, useMemo } from "react";

export const List = () => {
    const { budgets, setSelectedBudget, selectedBudget } = useBudgetStore();
    const { user } = useUserStore();
    const { isSmallScreen } = useScreenStore();
    const { closeMenuWithAnimation } = useMenuStore();

    const userBudgets = useMemo(
        () => budgets.filter((budget: Budget) => budget.userId === user?.id),
        [budgets, user?.id],
    );

    useScreenSizeChange();

    return (
        <ul className="budgets-list">
            {userBudgets.map((budget: Budget) => (
                <li
                    key={budget.id}
                    className={
                        selectedBudget?.id === budget.id
                            ? "budgets-list__item--selected"
                            : "budgets-list__item"
                    }
                >
                    <button
                        className="btn btn-link"
                        onClick={() => {
                            setSelectedBudget(budget);

                            if (isSmallScreen) closeMenuWithAnimation();
                        }}
                    >
                        {budget.name} |{" "}
                        {month(new Date(budget.date_added).getMonth())}-
                        {new Date(budget.date_added).getFullYear()}
                    </button>
                </li>
            ))}
        </ul>
    );
};

const useScreenSizeChange = () => {
    const { setIsSmallScreen } = useScreenStore();

    useEffect(() => {
        const smallMediaQuery = window.matchMedia("(max-width: 850px)");
        const largeMediaQuery = window.matchMedia("(min-width: 851px)");

        const handleSmallScreenChange = (event: MediaQueryListEvent) => {
            if (event.matches) {
                setIsSmallScreen(true);
            }
        };

        const handleLargeScreenChange = (event: MediaQueryListEvent) => {
            if (event.matches) {
                setIsSmallScreen(false);
            }
        };

        smallMediaQuery.addEventListener("change", handleSmallScreenChange);
        largeMediaQuery.addEventListener("change", handleLargeScreenChange);

        return () => {
            smallMediaQuery.removeEventListener(
                "change",
                handleSmallScreenChange,
            );
            largeMediaQuery.removeEventListener(
                "change",
                handleLargeScreenChange,
            );
        };
    }, [setIsSmallScreen]);
};