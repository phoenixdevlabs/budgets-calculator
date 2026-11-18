"use client";

import "./profileButton.scss";
import { UserIcon } from "@phosphor-icons/react";
import { useProfileStore } from "@/store/profileStore";

export const ProfileButton = () => {
    const { toggleProfileWithAnimation } = useProfileStore();

    return (
        <button
            className="icon profile-button"
            onClick={toggleProfileWithAnimation}
        >
            <UserIcon />
        </button>
    );
};
