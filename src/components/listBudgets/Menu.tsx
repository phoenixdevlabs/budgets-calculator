import "./menu.scss";
import { useMenuStore } from "@/store/menuStore";
import { ComponentSmallView } from "./ComponentSmallView";
import { useEffect } from "react";

export const Menu = () => {
    const { menuAnimationState, onMenuAnimationEnd } = useMenuStore();

    useScreenChange();

    const menuOpenCondition =
        menuAnimationState === "opening" ? " menu--open" : "";
    const menuCloseCondition =
        menuAnimationState === "closing" ? " menu--close" : "";

    return (
        <div
            className={`menu${menuOpenCondition}${menuCloseCondition}`}
            onAnimationEnd={onMenuAnimationEnd}
        >
            <ComponentSmallView />
        </div>
    );
};

const useScreenChange = () => {
    const { isOpen, closeMenu } = useMenuStore();

    useEffect(() => {
        if (!isOpen) return;

        const mediaQuery = window.matchMedia("(min-width: 851px)");

        const handleScreenChange = (event: MediaQueryListEvent) => {
            if (event.matches) {
                closeMenu();
            }
        };

        mediaQuery.addEventListener("change", handleScreenChange);

        return () => {
            mediaQuery.removeEventListener("change", handleScreenChange);
        };
    }, [isOpen, closeMenu]);
};
