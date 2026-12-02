import "./openCloseMenuButtons.scss";
import { useSidebarState } from "@/store/sidebarStore";
import { CaretLineLeftIcon, CaretLineRightIcon } from "@phosphor-icons/react";

export const OpenCloseMenuButtons = ({
    isCollapsed,
}: {
    isCollapsed: boolean;
}) => {
    const {
        collapseSidebar,
        expandSidebar,
        sidebarAnimationState,
    } = useSidebarState();

    if (
        (isCollapsed && sidebarAnimationState === "idle") ||
        (!isCollapsed && sidebarAnimationState === "expanding")
    ) {
        return (
            <div className="expand-button">
                <button onClick={expandSidebar} className="btn btn-icon">
                    <CaretLineRightIcon size={24} weight="bold" />
                </button>
            </div>
        );
    } else if (
        (!isCollapsed && sidebarAnimationState === "idle") ||
        (isCollapsed && sidebarAnimationState === "collapsing")
    ) {
        return (
            <div className="collapse-button">
                <button onClick={collapseSidebar} className="btn btn-icon">
                    <CaretLineLeftIcon size={24} weight="bold" />
                </button>
            </div>
        );
    }
};
