"use client";

import { Modal } from "../modal/Modal";
import { AddBudgetItemConfiguration } from "./AddBudgetItemConfiguration";

export const AddBudgetItemConfigurationArea = () => {

    return (
        <Modal name="budgetItemConfigurationModal">
            <AddBudgetItemConfiguration />
        </Modal>
    );
}