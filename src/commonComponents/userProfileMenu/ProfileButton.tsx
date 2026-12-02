"use client";

import "./profileButton.scss";
import { UserIcon } from "@phosphor-icons/react";
import { useProfileStore } from "@/store/profileStore";
import { User } from "@supabase/supabase-js";
import Image from "next/image";

export const ProfileButton = ({ user }: { user: User | null }) => {
    const { toggleProfileWithAnimation } = useProfileStore();

    if (!user || !user.user_metadata.avatar_url) {
        return (
            <button
                className="icon profile-button"
                onClick={toggleProfileWithAnimation}
            >
                <UserIcon size={20}/>
            </button>
        );
    }

    return (
        <button className="profile-button" onClick={toggleProfileWithAnimation}>

            <div className="profile-button__avatar-container">
                <Image
                    src={
                        user?.user_metadata.avatar_url || "/default-avatar.png"
                    }
                    alt="User Avatar"
                    fill
                    sizes="3rem"
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkiN5aDwADBAGRNvc/WQAAAABJRU5ErkJggg=="
                    className="profile-button__avatar"
                />
            </div>
        </button>
    );
};
