import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const path = req.nextUrl.pathname;

        // Admin Access
        if (path.startsWith("/admin") && token?.role !== "admin") {
            return NextResponse.redirect(new URL("/", req.url)); // Redirect to home or unauthorized
        }

        // Teacher Access
        if (path.startsWith("/teacher") && token?.role !== "teacher" && token?.role !== "admin") {
            return NextResponse.redirect(new URL("/", req.url));
        }

        // Dashboard access (all authenticated users) is handled by the default behavior
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
        pages: {
            signIn: "/auth/signin",
        },
    }
);

export const config = { matcher: ["/admin/:path*", "/teacher/:path*", "/dashboard/:path*"] };
