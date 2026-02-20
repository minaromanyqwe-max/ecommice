import { NextAuthOptions } from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { jwtDecode } from "jwt-decode" // لازم تتأكد إنك عامل import لدي
export const authoptions: NextAuthOptions = {
    pages: {
        signIn: "/login"
    },
    providers: [
        Credentials({
            name: "credentials",
            credentials: {
                email: { label: "email", type: "text" },
                password: { label: "password", type: "password" }
            },
            authorize: async (credentials) => {
                const res = await fetch(`${process.env.ipa}/auth/signin`, {
                    method: "POST",
                    body: JSON.stringify({
                        email: credentials?.email,
                        password: credentials?.password
                    }),
                    headers: {
                        "content-type": "application/json"
                    }
                })

                const data = await res.json();
                console.log(data);

                if (data.message === "success") { // تصحيح massages لـ message
                    const decoded: { id: string } = jwtDecode(data.token)
                    return {
                        id: decoded.id,
                        user: data.user,
                        token: data.token
                    }
                } else {
                    throw new Error("invalid password or email")
                }
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.user = user.user
                token.token = user.token
            }
            return token
        },
        async session({ session, token }) {
            session.user = token.user
            session.token = token.token
            return session
        }
    }

}





