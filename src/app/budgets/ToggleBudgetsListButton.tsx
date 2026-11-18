"use client";

import { ListIcon } from "@phosphor-icons/react";
import { useMenuStore } from "@/store/menuStore";
import { usePathname } from "next/navigation";

export const ToggleBudgetsListButton = () => {
    const { openMenuWithAnimation } = useMenuStore();
    const pathname = usePathname();

    const handleOpenMenu = () => {
        openMenuWithAnimation();
    };

    if (pathname !== "/budgets") {
        return null; // Render the button only on the /budgets page
    }

    return (
        <button className="icon" onClick={handleOpenMenu}>
            <ListIcon size={24} />
        </button>
    );
};
