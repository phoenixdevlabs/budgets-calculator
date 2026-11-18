"use client";

import { useState } from "react";
import { Modal } from "../modal/Modal";
import { Budget } from "@/types";
import { AddBudget } from "./AddBudget";
export const AddBudgetArea = () => {
    const [budget, setBudget] = useState<Partial<Budget> | undefined>(
        undefined,
    );

    return (
        <Modal name="budgetsModal" onClose={() => setBudget(undefined)}>
            <AddBudget budget={budget} setBudget={setBudget} />
        </Modal>
    );
};
