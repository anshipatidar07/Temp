// // // src/middleware.ts
// // import { NextResponse } from 'next/server';
// // import type { NextRequest } from 'next/server';

// // // 1. You MUST export a function named 'middleware'
// // export function middleware(request: NextRequest) {
// //   const role = request.cookies.get('userRole')?.value;
// //   const { pathname } = request.nextUrl;

// //   // List routes that require FULL/WRITE access
// //   const restrictedPaths = ['/transport', '/roomAllocation', '/settings', '/event/create'];

// //   const isRestricted = restrictedPaths.some(path => pathname.startsWith(path));

// //   // Check if user has "READ" only access for a restricted path
// //   if (isRestricted && role === 'READ') {
// //     return NextResponse.redirect(new URL('/dashboard', request.url));
// //   }

// //   return NextResponse.next();
// // }

// // // 2. The config must be a separate named export
// // export const config = {
// //   matcher: [
// //     '/transport/:path*',
// //     '/roomAllocation/:path*',
// //     '/settings/:path*',
// //     '/event/create', // Added your specific error path here
// //   ],
// // };
// import { withAuth } from "next-auth/middleware";
// import { NextResponse } from "next/server";

// export default withAuth(
//   function middleware(req) {
//     // 1. Get the token (securely decoded by NextAuth)
//     const token = req.nextauth.token;
//     const isSuperAdmin = token?.isSuperAdmin;
//     const userRole = token?.role; // Assuming you store 'READ'/'WRITE' in the token
//     const pathname = req.nextUrl.pathname;

//     console.log(`[Middleware] Path: ${pathname} | Role: ${userRole} | SuperAdmin: ${isSuperAdmin}`);

//     // -----------------------------------------------------------------
//     // CHECK 1: SUPER ADMIN PROTECTION
//     // -----------------------------------------------------------------
//     // If trying to access /superAdmin AND not a superAdmin -> Block them
//     if (pathname.startsWith("/superAdmin") && isSuperAdmin !== true) {
//       return NextResponse.redirect(new URL("/unauthorized", req.url));
//     }

//     // -----------------------------------------------------------------
//     // CHECK 2: RESTRICTED WRITE PATHS (Your custom logic)
//     // -----------------------------------------------------------------
//     // List routes that require FULL/WRITE access
//     const restrictedPaths = ['/transport', '/roomAllocation', '/settings', '/event/create'];
    
//     // Check if the current path starts with any restricted path
//     const isRestrictedPath = restrictedPaths.some(path => pathname.startsWith(path));

//     // If path is restricted AND user only has 'READ' access -> Block them
//     // Note: Adjust 'READ' to match exactly what your DB returns (e.g. "reader", "viewer")
//     if (isRestrictedPath && userRole === 'READ') {
//        // Redirect to dashboard or a specific "access denied" page
//        return NextResponse.redirect(new URL("/superAdmin/dashboard", req.url));
//     }

//     // If checks pass, let them through
//     return NextResponse.next();
//   },
//   {
//     callbacks: {
//       // This ensures the user is logged in before the middleware logic above even runs
//       authorized: ({ token }) => !!token,
//     },
//     // pages: { signIn: "/login" }, // Optional: redirect here if not logged in
//   }
// );

// export const config = {
//   matcher: [
//     // 1. Super Admin Routes
//     "/superAdmin/:path*",
    
//     // 2. Restricted Feature Routes
//     "/transport/:path*",
//     "/roomAllocation/:path*",
//     "/settings/:path*",
//     "/event/create",
//   ],
// };

import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isSuperAdmin = !!token?.isSuperAdmin;
    const userRole = token?.role || req.cookies.get("userRole")?.value;
    const pathname = req.nextUrl.pathname;

    // console.log(`[Middleware] Path: ${pathname} | SuperAdmin: ${isSuperAdmin}`);

    // =================================================================
    // ZONE 1: SUPER ADMIN AREA (/superAdmin/*)
    // =================================================================
    if (pathname.startsWith("/superAdmin")) {
      // If a NON-SuperAdmin tries to enter here -> Kick them to regular dashboard
      if (!isSuperAdmin) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
      // If they ARE SuperAdmin, let them proceed
      return NextResponse.next();
    }

    // =================================================================
    // ZONE 2: REGULAR ADMIN AREA (/transport, /settings, etc.)
    // =================================================================
    // If we are here, the path is NOT /superAdmin (because of the block above).
    
    // 1. CONTAIN SUPER ADMIN:
    // If a SuperAdmin tries to enter regular admin pages -> Kick them back to SuperAdmin Dashboard
    if (isSuperAdmin) {
       return NextResponse.redirect(new URL("/superAdmin/dashboard", req.url));
    }

    // 2. CHECK REGULAR ADMIN PERMISSIONS:
    // Define routes that require specific "WRITE" access
    const restrictedPaths = ['/transport', '/roomAllocation', '/settings', '/event/create'];
    const isRestrictedPath = restrictedPaths.some(path => pathname.startsWith(path));

    // If path is restricted AND regular admin has 'READ' only -> Block them
    if (isRestrictedPath && userRole === 'READ') {
       return NextResponse.redirect(new URL("/dashboard?error=read_only", req.url));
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
  matcher: [
    // 1. Super Admin Routes
    "/superAdmin/:path*",
    
    // 2. Regular Admin / Feature Routes
    "/transport/:path*",
    "/roomAllocation/:path*",
    "/settings/:path*",
    "/event/create",
    "/dashboard/:path*", // You likely want to include this too
  ],
};