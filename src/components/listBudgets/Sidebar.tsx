import "./sidebar.scss";
import { useSidebarState } from "@/store/sidebarStore";
import { ComponentLargeView } from "./ComponentLargeView";
import { OpenCloseMenuButtons } from "./OpenCloseMenuButtons";

export const Sidebar = () => {
    const { isCollapsed, sidebarAnimationState } = useSidebarState();

    return (
        <div className="sidebar">
            <OpenCloseMenuButtons />

            {!isCollapsed && sidebarAnimationState === "idle" && (
                <ComponentLargeView />
            )}
        </div>
    );
};
