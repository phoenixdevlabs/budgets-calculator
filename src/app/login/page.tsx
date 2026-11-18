import "./login.scss";
import { loginWithGithub } from "@/actions/auth";

export default function LoginPage() {
    return (
        <div className="login">
            <h1>Login</h1>

            <form action={loginWithGithub}>
                <button type="submit">Sign in</button>
            </form>
        </div>
    );
}
