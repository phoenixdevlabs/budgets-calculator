import "./header.scss";
import { ToggleBudgetsListButton } from "@/app/budgets/ToggleBudgetsListButton";
import { UserProfileManager } from "@/components/userProfileMenu/UserProfileManager";
import Link from "next/link";

export default function Header() {
    return (
        <header className="header">
            <div className="header__menu-button">
                <ToggleBudgetsListButton />
            </div>
            <Link href="/" className="app-home-link">
                <h1>Budget App</h1>
            </Link>
            <UserProfileManager />
        </header>
    );
}
