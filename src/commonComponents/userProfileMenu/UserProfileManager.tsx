"use client";

import { useEffect, useRef } from "react";
import { ProfileButton } from "./ProfileButton";
import { ProfileOptions } from "./ProfileOptions";
import { useProfileStore } from "@/store/profileStore";
import { User } from "@supabase/supabase-js";

export const UserProfileManager = ({ user }: { user: User | null }) => {
    const { isOpen, closeProfileWithAnimation } = useProfileStore();
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!isOpen) return;

        const onBodyClick = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                closeProfileWithAnimation();
            }
        };

        const onKeyPress = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                closeProfileWithAnimation();
            }
        };

        document.addEventListener("keydown", onKeyPress);

        document.body.addEventListener("click", onBodyClick);

        return () => {
            document.body.removeEventListener("click", onBodyClick);
            document.removeEventListener("keydown", onKeyPress);
        };
    }, [isOpen, closeProfileWithAnimation]);

    return (
        <div className="profile" ref={ref}>
            <ProfileButton user={user}/>
            <ProfileOptions user={user} />
        </div>
    );
};
