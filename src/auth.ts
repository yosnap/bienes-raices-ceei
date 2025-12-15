import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            authorize: async (credentials) => {
                // Mock Auth: accept any email with password "admin"
                if (credentials.password === "admin") {
                    return {
                        id: "user-1",
                        name: "Demo User",
                        email: credentials.email as string,
                    }
                }
                return null
            },
        }),
    ],
    pages: {
        signIn: "/login",
    },
    secret: process.env.AUTH_SECRET || "secret-fallback-123456",
})
