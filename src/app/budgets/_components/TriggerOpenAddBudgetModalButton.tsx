"use client";

import "./triggerOpenAddBudgetModalButton.scss";
import { useModalTrigger } from "@/commonComponents/modal/modalStore";
import { PlusIcon } from "@phosphor-icons/react";

export const TriggerOpenAddBudgetModalButton = () => {
    const { triggerOpen } = useModalTrigger();

    return (
        <button
            className="btn btn-icon-round add-button"
            onClick={() => {
                triggerOpen("budgetsModal");
            }}
        >
            <PlusIcon size={20}/>
        </button>
    );
};
