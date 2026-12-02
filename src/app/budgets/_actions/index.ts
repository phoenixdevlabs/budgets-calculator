import { getLoggedUser } from "@/actions/auth";
import {
    createBudget,
    createBudgetItem,
    deleteBudget,
    updateBudget,
} from "@/actions/db";
import { NewBudget, NewBudgetItem } from "@/types";
import { redirect } from "next/navigation";

export async function updateBudgetName(
    initialState: { error: string; message: string },
    formData: FormData,
) {
    const budgetName = formData.get("budgetName");
    const budgetId = Number(formData.get("budgetId"));

    if (typeof budgetName !== "string" || !budgetName) {
        return {
            error: "No valid name provided",
            message: "Please provide a valid name for your budget",
        };
    }

    const updated = await updateBudget(budgetId, {
        name: budgetName,
    });

    if (!updated) {
        return {
            error: "Update error",
            message: "An error ocurred while updating the budget name",
        };
    }

    return { error: "", message: "" };
}

export async function deleteBudgetById(budgetId: number) {
    if (budgetId) {
        await deleteBudget(budgetId);
        redirect("/budgets");
    }
}

export async function createNewBudget(budget: NewBudget) {
    const user = await getLoggedUser();

    if (!user) {
        throw new Error("Authentication error: there is no logged user!");
    }

    const response = await createBudget({
        ...budget,
        userId: user.id,
        reference: new Date().toISOString().split("T")[0],
        date_added: new Date(),
    });

    return response;
}

export async function createNewBudgetItem(budgetItem: NewBudgetItem) {
    const user = await getLoggedUser();

    if (!user) {
        throw new Error("Authentication error: there is no logged user!");
    }

    return await createBudgetItem({
        ...budgetItem,
        userId: user.id,
        date_added: new Date(),
    });
}

/* export async function createNewBudgetItemConfiguration(
    budgetItemConfiguration: NewBudgetItemCOnfiguration,
) {
    const user = await getLoggedUser();

    if (!user) {
        throw new Error("Authentication error: there is no logged user!");
    }

    return await createNewBudgetItemConfiguration({
        ...budgetItemConfigurations,
        userId: user.id,

    })
} */
