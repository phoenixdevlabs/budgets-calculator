"use client";

import "./sidebar.scss";
import { useSidebarState } from "@/store/sidebarStore";
import { OpenCloseMenuButtons } from "./OpenCloseMenuButtons";
import { TriggerOpenAddBudgetModalButton } from "./TriggerOpenAddBudgetModalButton";
import { BudgetsList } from "./BudgetsList";
import { useEffect } from "react";
import { Budget } from "@/types";

export const Sidebar = ({
    budgets,
    initialIsCollapsed,
}: {
    budgets: Budget[]
    initialIsCollapsed: boolean;
}) => {
    const {
        isCollapsed,
        sidebarAnimationState,
        onSidebarAnimationEnd,
        initialize,
        isInitialized,
    } = useSidebarState();

    useEffect(() => {
        initialize(initialIsCollapsed);
    }, [initialize, initialIsCollapsed]);

    const sidebarIsCollapsed = isInitialized ? isCollapsed : initialIsCollapsed;

    let className = "sidebar";

    if (sidebarAnimationState === "expanding") {
        className = "sidebar sidebar--expanding";
    }

    if (sidebarAnimationState === "collapsing") {
        className = "sidebar sidebar--collapsing";
    }

    if (sidebarAnimationState === "idle" && sidebarIsCollapsed) {
        className = "sidebar sidebar--collapsed";
    }

    if (sidebarAnimationState === "idle" && !sidebarIsCollapsed) {
        className = "sidebar sidebar--expanded";
    }

    return (
        <div className={className} onAnimationEnd={onSidebarAnimationEnd}>
            <div className="sidebar__open-close-menu-buttons">
                <OpenCloseMenuButtons isCollapsed={sidebarIsCollapsed} />
            </div>
            <div className="sidebar__trigger-open-add-budget-modal-button">
                <TriggerOpenAddBudgetModalButton />
            </div>
            {(!sidebarIsCollapsed ||
                (sidebarIsCollapsed && sidebarAnimationState === "collapsing")) && (
                <div className="sidebar__content">
                    <BudgetsList budgets={budgets} />
                </div>
            )}
        </div>
    );
};
