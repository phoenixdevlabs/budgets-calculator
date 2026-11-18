import "./component-large-view.scss";
import { useModalTrigger } from "../modal/modalStore";
import { PlusIcon } from "@phosphor-icons/react";
import { List } from "./List";

export const ComponentLargeView = () => {
    const { triggerOpen } = useModalTrigger();

    return (
        <div className="component-large-view">
            <List />

            <button
                className="btn btn-icon-round add-button"
                onClick={() => {
                    triggerOpen("budgetsModal");
                }}
            >
                <PlusIcon size={24} />
            </button>
        </div>
    );
};
