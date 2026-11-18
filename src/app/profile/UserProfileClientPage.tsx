"use client";

import { useUserStore } from "@/store/userStore";
import { loginWithGithub, signOut } from "@/actions/auth";
import Image from "next/image";
import { Loader } from "@/components/Loaders/Loader";

export const UserProfile = () => {
    const { user, hasHydrated } = useUserStore();

    if (!hasHydrated) {
        return (
            <div className="user-profile-client">
                <Loader />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="user-profile-client">
                <form action={loginWithGithub}>
                    <button className="user-profile-client__signin-button">
                        Sign in
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div className="user-profile-client">
            <div className="user-profile-client__avatar-container">
                <Image
                    src={user.user_metadata.avatar_url || "/default-avatar.png"}
                    alt="User Avatar"
                    fill
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkiN5aDwADBAGRNvc/WQAAAABJRU5ErkJggg=="
                    className="user-profile-client__avatar"
                />
            </div>
            <div className="user-profile-client__profile-info">
                <p className="user-profile-client__profile-info--email">
                    {user.email}
                </p>

                <p className="user-profile-client__profile-info--last-sign-in">
                    Last sign in:{" "}
                    {user.last_sign_in_at &&
                        new Date(user.last_sign_in_at).toLocaleString()}
                </p>
            </div>

            <form action={signOut}>
                <button type="submit" className="user-profile-client__signout-button">
                    Sign out
                </button>
            </form>
        </div>
    );
};
