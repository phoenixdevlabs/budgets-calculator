"use client";

import "./toggleBudgetListButton.scss";
import { ListIcon } from "@phosphor-icons/react";
import { useMenuStore } from "@/store/menuStore";

export const ToggleBudgetsListButton = () => {
    const { openMenuWithAnimation } = useMenuStore();

    const handleOpenMenu = () => {
        openMenuWithAnimation();
    };

    return (
        <div className="toggle-budget-list-button">
            <button className="icon" onClick={handleOpenMenu}>
                <ListIcon size={24} />
            </button>
        </div>
    );
};
