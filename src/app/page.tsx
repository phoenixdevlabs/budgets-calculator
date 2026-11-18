"use server";

import Link from "next/link";
import "./page.scss";

export default async function Home() {
    return (
        <div className="home">

            <Link href="/budgets" className="home__link">
                <h2>View My Budgets</h2>
            </Link>

            <Link href="/profile" className="home__link">
                <h2>View My Profile</h2>
            </Link>

        </div>
    );
}
