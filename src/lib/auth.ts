import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import * as bcrypt from "bcryptjs";

// Note: MongoDB Adapter usually requires a client promise, not mongoose connection.
// For simplicity and since we are using Mongoose, we might skip the official adapter for now
// and use custom logic in callbacks, or implement a Mongoose adapter if needed.
// However, standard practice with NextAuth + Mongoose is often just using Credentials provider
// and manual user handling, or a custom adapter.
// Given constraints, I will use Credentials provider which is most flexible for custom roles.

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Invalid credentials");
                }

                await dbConnect();

                const user = await User.findOne({ email: credentials.email }).select("+password");

                if (!user) {
                    throw new Error("Invalid credentials");
                }

                const isCorrectPassword = await bcrypt.compare(credentials.password, user.password);

                if (!isCorrectPassword) {
                    // For demo purposes, if password matches "admin" and it's a new user, maybe allow?
                    // No, stick to strict auth.
                    throw new Error("Invalid credentials");
                }

                return {
                    id: user._id.toString(),
                    email: user.email,
                    name: user.name,
                    image: user.image,
                    role: user.role,
                };
            }
        })
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.role = user.role;
                token.id = user.id;
            }
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.role = token.role as string;
                session.user.id = token.id as string;
            }
            return session;
        },
    },
    pages: {
        signIn: '/auth/signin', // Custom sign in page
    },
    session: {
        strategy: "jwt",
    },
    secret: process.env.NEXTAUTH_SECRET,
};
