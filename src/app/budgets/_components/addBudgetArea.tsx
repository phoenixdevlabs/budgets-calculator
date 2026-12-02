"use client";

import { useCallback, useState } from "react";
import { NewBudget } from "@/types";
import { Modal } from "@/commonComponents/modal/Modal";
import { AddBudget } from "./AddBudget";
export const AddBudgetArea = () => {
    const [budget, setBudget] = useState<NewBudget | undefined>(undefined);

    const hasUnsavedChanges = Boolean(
        budget &&
        Object.values(budget).some((val) => val !== "" && val != null),
    );

    const handleReset = useCallback(() => setBudget(undefined), []);

    return (
        <Modal
            name="budgetsModal"
            onClose={handleReset}
            hasUnsavedChanges={hasUnsavedChanges}
        >
            <AddBudget budget={budget} setBudget={setBudget} />
        </Modal>
    );
};
