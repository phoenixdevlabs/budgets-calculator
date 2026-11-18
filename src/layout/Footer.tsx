"use client";

import "./footer.scss";
import { GithubLogoIcon, HeartIcon } from "@phosphor-icons/react";

export default function Footer() {
    return (
        <footer className="footer">
            <p>
                &copy; 2026 Budget App | Made with{" "}
                <HeartIcon size={24} weight="fill" color="red" /> by{" "}
                <a href="https://github.com/phoenixdevlabs">PhoenixDevLabs <GithubLogoIcon size={16} weight="fill" color="white" /></a>
            </p>
        </footer>
    );
}
