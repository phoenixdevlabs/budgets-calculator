"use client";

import { Modal } from "@/commonComponents/modal/Modal";
import { AddBudgetItemConfiguration } from "./AddBudgetItemConfiguration";


export const AddBudgetItemConfigurationArea = () => {

    return (
        <Modal name="budgetItemConfigurationModal">
            <AddBudgetItemConfiguration />
        </Modal>
    );
}