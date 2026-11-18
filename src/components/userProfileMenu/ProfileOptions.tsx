"use client";

import "./profileOptions.scss";
import Link from "next/link";
import { useProfileStore } from "@/store/profileStore";
import { useUserStore } from "@/store/userStore";
import { signOut, loginWithGithub } from "@/actions/auth";
import { usePathname } from "next/navigation";

export const UserProfile = () => {
    const {
        profileAnimationState,
        onProfileAnimationEnd,
        closeProfileWithAnimation,
    } = useProfileStore();
    const { user } = useUserStore();
    const pathname = usePathname();

    const renderProfile = () => {
        if (!user) {
            return (
                <div
                    className={`user-profile${profileAnimationState === "opening" ? " user-profile--open" : ""}${profileAnimationState === "closing" ? " user-profile--close" : ""}`}
                    onAnimationEnd={onProfileAnimationEnd}
                >
                    <form action={loginWithGithub}>
                        <button
                            className="user-profile__logout-button"
                            onClick={closeProfileWithAnimation}
                        >
                            Sign in
                        </button>
                    </form>
                </div>
            );
        }

        return (
            <div
                className={`user-profile${profileAnimationState === "opening" ? " user-profile--open" : ""}${profileAnimationState === "closing" ? " user-profile--close" : ""}`}
                onAnimationEnd={onProfileAnimationEnd}
            >
                <div className="user-profile__profile-email">{user.email}</div>
                <Link
                    className={`user-profile__profile-link profile-item${pathname === "/budgets" ? " profile-item--active" : ""}`}
                    href="/budgets"
                    onClick={closeProfileWithAnimation}
                >
                    Budgets
                </Link>
                <Link
                    className={`user-profile__profile-link profile-item${pathname === "/profile" ? " profile-item--active" : ""}`}
                    href="/profile"
                    onClick={closeProfileWithAnimation}
                >
                    Profile
                </Link>
                <form action={signOut}>
                    <button
                        className="user-profile__logout-button"
                        onClick={closeProfileWithAnimation}
                    >
                        Sign out
                    </button>
                </form>
            </div>
        );
    };

    return renderProfile();
};
