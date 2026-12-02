import "./header.scss";
import { ToggleBudgetsListButton } from "@/app/budgets/_components/ToggleBudgetsListButton";
import { UserProfileManager } from "@/commonComponents/userProfileMenu/UserProfileManager";
import { User } from "@supabase/supabase-js";
import Link from "next/link";

export default function Header({ user }: { user: User | null }) {
    return (
        <header className="header">
            <ToggleBudgetsListButton />
            <Link href="/" className="app-home-link">
                <h1>Budget App</h1>
            </Link>
            <UserProfileManager user={user} />
        </header>
    );
}
