import { useMenuStore } from "@/store/menuStore";
import { useModalTrigger } from "../modal/modalStore";
import { PlusIcon, XIcon } from "@phosphor-icons/react";
import { List } from "./List";

export const ComponentSmallView = () => {
    const { closeMenuWithAnimation } = useMenuStore();
    const { triggerOpen } = useModalTrigger();

    return (
        <>
            <div className="list-budgets__close-button">
                <button className="Icon" onClick={closeMenuWithAnimation}>
                    <XIcon size={24} />
                </button>
            </div>

            <List />

            <button
                className="btn btn-icon-round add-button"
                onClick={() => {
                    triggerOpen("budgetsModal");
                    closeMenuWithAnimation();
                }}
            >
                <PlusIcon size={24} />
            </button>
        </>
    );
};
