"use client";

import "./addBudget.scss";
import { SubmitEvent, useCallback } from "react";
import { useModalStore } from "@/commonComponents/modal/ModalContext";
import { useModalTrigger } from "@/commonComponents/modal/modalStore";
import { createNewBudget } from "../_actions";
import { useRouter } from "next/navigation";
import { NewBudget } from "@/types";

export const AddBudget = ({
    budget,
    setBudget,
}: {
    budget: NewBudget | undefined;
    setBudget: React.Dispatch<React.SetStateAction<NewBudget | undefined>>;
}) => {
    const closeModalWithAnimation = useModalStore(
        (state) => state.closeModalWithAnimation,
    );
    const { triggerClose } = useModalTrigger();
    
    const router = useRouter();

    const onAddBudget = useCallback(
        async (e: SubmitEvent) => {
            e.preventDefault();

            if (budget) {
                /* Save to the database */
                const response = await createNewBudget({
                    ...budget,
                });

                if (response) {
                    setBudget(undefined);
                    closeModalWithAnimation();
                    triggerClose();

                    router.push(`/budgets/${response.id}`);
                }
            }
        },
        [budget, setBudget, closeModalWithAnimation, triggerClose, router],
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
                                ...budget as NewBudget,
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
                                ...budget as NewBudget,
                                description: e.target.value as string,
                            })
                        }
                    />
                </div>

                {/* <div className="form-group">
                    <label htmlFor="reference">Reference</label>
                    <input
                        type="text"
                        id="reference"
                        name="reference"
                        value={new Date().toISOString().split("T")[0]}
                        onChange={(e) =>
                            setBudget({
                                ...budget as NewBudget,
                                reference: e.target.value as string,
                            })
                        }
                    />
                </div> */}

                <button
                    className="btn btn-primary add-budget__add-button"
                    type="submit"
                    disabled={!budget?.name || !budget?.description}
                >
                    Add
                </button>
            </form>
        </div>
    );
};
