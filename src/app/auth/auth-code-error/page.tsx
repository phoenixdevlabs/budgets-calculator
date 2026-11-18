import Link from "next/link";

export default function Page() {
    return (
        <div>
            <h2>Error page</h2>

            <p>There was an error with the auth process.</p>

            <Link href="/">Return Home</Link>
            
            </div>
    );
}