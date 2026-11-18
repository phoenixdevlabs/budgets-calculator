import "./profilePage.scss";
import { UserProfile } from "./UserProfileClientPage";

export default async function ProfilePage() {
    return (
        <div className="profile-page">
            <h1>Profile</h1>

            <UserProfile />
        </div>
    );
}
