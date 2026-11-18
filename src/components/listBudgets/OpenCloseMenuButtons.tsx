import "./openCloseMenuButtons.scss";
import { useSidebarState } from "@/store/sidebarStore";
import { CaretLineLeftIcon, CaretLineRightIcon } from "@phosphor-icons/react";

export const OpenCloseMenuButtons = () => {
    const {
        isCollapsed,
        collapseSidebar,
        expandSidebar,
        sidebarAnimationState,
    } = useSidebarState();

    return (
        <div className="open-close-menu-buttons">
            {(isCollapsed && sidebarAnimationState === "idle") ||
            (!isCollapsed && sidebarAnimationState === "expanding") ? (
                <div className="list-budgets__expand-button">
                    <button onClick={expandSidebar} className="btn btn-icon">
                        <CaretLineRightIcon size={24} weight="bold" />
                    </button>
                </div>
            ) : (
                <div className="list-budgets__collapse-button">
                    <button onClick={collapseSidebar} className="btn btn-icon">
                        <CaretLineLeftIcon size={24} weight="bold" />
                    </button>
                </div>
            )}
        </div>
    );
};
