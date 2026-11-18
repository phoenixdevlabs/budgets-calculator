"use client";

import "./addBudget.scss";
import { Budget } from "@/types";
import { SubmitEvent, useCallback } from "react";
import { useBudgetStore } from "@/store/budgetStore";
import { useUserStore } from "@/store/userStore";
import { createBudget } from "@/actions/db";
import { useModalStore } from "@/components/modal/ModalContext";
import { useModalTrigger } from "@/components/modal/modalStore";

export const AddBudget = ({
    budget,
    setBudget,
}: {
    budget: Partial<Budget> | undefined;
    setBudget: React.Dispatch<
        React.SetStateAction<Partial<Budget> | undefined>
    >;
}) => {
    const { addBudget, setSelectedBudget } = useBudgetStore();
    const closeModalWithAnimation = useModalStore(
        (state) => state.closeModalWithAnimation,
    );
    const { triggerClose } = useModalTrigger();

    const { user } = useUserStore();

    const onAddBudget = useCallback(
        async (e: SubmitEvent) => {
            e.preventDefault();

            /* Save to the database */
            if (user) {
                const response = await createBudget({
                    userId: user.id,
                    name: budget?.name,
                    description: budget?.description,
                    reference:
                        budget?.reference ||
                        new Date().toISOString().split("T")[0],
                    date_added: new Date(),
                });

                if (response) {
                    addBudget({ ...response });
                    setBudget(undefined);
                    closeModalWithAnimation();
                    triggerClose();
                    setSelectedBudget({ ...response });
                }
            }
        },
        [addBudget, budget, setBudget, closeModalWithAnimation, triggerClose, setSelectedBudget, user],
    );

    return (
        <div className="add-budget">
            <h2>Add New Budget</h2>

            <form onSubmit={onAddBudget}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={(budget?.name as string) || ""}
                        onChange={(e) =>
                            setBudget({
                                ...budget,
                                name: e.target.value as string,
                            })
                        }
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <input
                        type="text"
                        id="description"
                        name="description"
                        value={(budget?.description as string) || ""}
                        onChange={(e) =>
                            setBudget({
                                ...budget,
                                description: e.target.value as string,
                            })
                        }
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="reference">Reference</label>
                    <input
                        type="text"
                        id="reference"
                        name="reference"
                        value={new Date().toISOString().split("T")[0]}
                        onChange={(e) =>
                            setBudget({
                                ...budget,
                                reference: e.target.value as string,
                            })
                        }
                    />
                </div>

                <button
                    className="btn btn-primary add-budget__add-button"
                    type="submit"
                    disabled={
                        !budget?.name ||
                        !budget?.description 
                    }
                >
                    Add
                </button>
            </form>
        </div>
    );
};
