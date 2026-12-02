import "./page.scss";
import Image from "next/image";
import { getLoggedUser, signOut } from "@/actions/auth";

export default async function ProfilePage() {
    const user = await getLoggedUser();

    if (!user) return null;

    return (
        <div className="profile-page">
            <div className="profile-page__avatar-container">
                <Image
                    src={user.user_metadata.avatar_url || "/default-avatar.png"}
                    alt="User Avatar"
                    fill
                    sizes="25rem"
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkiN5aDwADBAGRNvc/WQAAAABJRU5ErkJggg=="
                    className="profile-page__avatar"
                />
            </div>
            <div className="profile-page__profile-info">
                <p className="profile-page__profile-info--email">
                    {user.email}
                </p>

                <p className="profile-page__profile-info--last-sign-in">
                    Last sign in:{" "}
                    {user.last_sign_in_at &&
                        new Date(user.last_sign_in_at).toLocaleString()}
                </p>
            </div>

            <form action={signOut}>
                <button type="submit" className="profile-page__signout-button">
                    Sign out
                </button>
            </form>
        </div>
    );
}
