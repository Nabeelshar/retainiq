import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

const PAGE_ACCESS: Record<string, string[]> = {
  "/dashboard": ["ADMIN", "HR", "FLOOR_WORKER"],
  "/dashboard/employees": ["ADMIN", "HR"],
  "/dashboard/training": ["ADMIN", "HR"],
  "/dashboard/departments": ["ADMIN", "HR"],
  "/dashboard/turnover": ["ADMIN", "HR"],
  "/dashboard/reports": ["ADMIN", "HR"],
  "/dashboard/my-training": ["FLOOR_WORKER", "HR", "ADMIN"],
};

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;

    // Find matching route
    const matchedRoute = Object.keys(PAGE_ACCESS)
      .sort((a, b) => b.length - a.length) // longest first
      .find((route) => pathname === route || pathname.startsWith(route + "/"));

    if (matchedRoute) {
      const allowedRoles = PAGE_ACCESS[matchedRoute];
      const userRole = token?.role as string;

      if (!allowedRoles.includes(userRole)) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*"],
};
