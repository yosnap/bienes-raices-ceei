"use client";

import { useActionState } from "react";
// We need a server action for login if using credentials with Auth.js v5 easily or just standard form login
// For MVP speed and simplicity with credentials provider, we can use signIn from client or simple form.
// Let's use simple client side signIn

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        // Using redirect: false to handle errors manually
        const result = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

        if (result?.error) {
            setError("Invalid credentials. Try email: whatever, password: admin");
        } else {
            router.push("/dashboard");
            router.refresh();
        }
    };

    return (
        <div className="flex h-screen items-center justify-center bg-muted">
            <form onSubmit={handleSubmit} className="w-full max-w-md bg-background p-8 rounded-xl shadow-lg border">
                <h1 className="text-2xl font-bold mb-6 text-center">Login to Dashboard</h1>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md"
                            placeholder="admin@example.com"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border rounded-md"
                            placeholder="admin"
                            required
                        />
                        <p className="text-xs text-muted-foreground mt-1">Hint: password is 'admin'</p>
                    </div>

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <button className="w-full bg-primary text-white font-bold py-2 rounded-lg hover:opacity-90">
                        Sign In
                    </button>
                </div>
            </form>
        </div>
    );
}
