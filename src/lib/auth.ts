
// import { NextAuthOptions } from "next-auth";
// import GoogleProvider from "next-auth/providers/google";
// import jwt from "jsonwebtoken";

// export const authOptions: NextAuthOptions = {
//   providers: [
//     GoogleProvider({
//       clientId: process.env.GOOGLE_CLIENT_ID!,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//       authorization: {
//         params: { prompt: "select_account", access_type: "offline", response_type: "code" },
//       },
//     }),
//   ],
//   session: { strategy: "jwt" },
//   jwt: { secret: process.env.NEXTAUTH_SECRET },
//   callbacks: {
//     async jwt({ token, account, profile }) {
//       if (account && profile && profile.email) {
        
//         // ---------------------------------------------------------
//         // 1. Check Super Admin Status (Call your Backend)
//         // ---------------------------------------------------------
//         try {
//           const checkUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/superadmin/check?email=${profile.email}`;
//           const res = await fetch(checkUrl, { method: "GET" });
//           const data = await res.json();
          
//           token.isSuperAdmin = data?.isSuperAdmin || false;
//         } catch (error) {
//           console.error("SuperAdmin Check Failed:", error);
//           token.isSuperAdmin = false;
//         }

//         // ---------------------------------------------------------
//         // 2. Regular Admin Login (Your existing logic)
//         // ---------------------------------------------------------
//         try {
//           const loginUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/admin/login`;
//           const response = await fetch(loginUrl, {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ email: profile.email, fullName: profile.name }),
//           });
//           const data = await response.json().catch(() => null);
//           if (data?.adminId) token.adminId = data.adminId;
//         } catch (err) { console.error("Admin Login Failed:", err); }
//       }
//       return token;
//     },

//     async session({ session, token }) {
//       session.user.adminId = token.adminId as string;
//       session.user.isSuperAdmin = token.isSuperAdmin as boolean; // Pass to Frontend
      
//       // Sign the token so the Backend can decode it later
//       const { exp, iat, ...payload } = token;
//       session.accessToken = jwt.sign(payload, process.env.NEXTAUTH_SECRET!, { expiresIn: "1h" });
      
//       return session;
//     },
//   },
//   secret: process.env.NEXTAUTH_SECRET,
//   pages: { signIn: "/login" }, // Update this to your actual login route
// };
// src/lib/auth.ts
import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import jwt from "jsonwebtoken";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: { prompt: "select_account", access_type: "offline", response_type: "code" },
      },
    }),
  ],
  session: { strategy: "jwt" },
  jwt: { secret: process.env.NEXTAUTH_SECRET },
  callbacks: {
    async jwt({ token, account, profile }) {
      // This block ONLY runs on initial sign-in.
      if (account && profile && profile.email) {
        
        // 1. Check Super Admin Status
        try {
          // Ensure this URL is reachable from the server side (e.g., localhost needs port)
          const checkUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/superadmin/check?email=${profile.email}`;
          const res = await fetch(checkUrl, { method: "GET", cache: "no-store" });
          
          if (res.ok) {
            const data = await res.json();
            token.isSuperAdmin = !!data?.isSuperAdmin; // Force boolean
          } else {
            console.error("SuperAdmin Check: API returned non-200", res.status);
            token.isSuperAdmin = false;
          }
        } catch (error) {
          console.error("SuperAdmin Check Failed:", error);
          token.isSuperAdmin = false;
        }

        // 2. Regular Admin Login logic (Optional based on your needs)
        try {
          const loginUrl = `${process.env.NEXT_PUBLIC_API_URL}/api/admin/login`;
          const response = await fetch(loginUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: profile.email, fullName: profile.name }),
          });
          const data = await response.json().catch(() => null);
          if (data?.adminId) token.adminId = data.adminId;
        } catch (err) { 
          console.error("Admin Login Failed:", err); 
        }
      }
      return token;
    },

    async session({ session, token }) {
      // Pass the token data to the client-side session
      if (session.user) {
        session.user.adminId = token.adminId as string;
        session.user.isSuperAdmin = token.isSuperAdmin as boolean;
      }
      
      // If you need the raw token string for API calls:
      const { exp, iat, ...payload } = token;
      session.accessToken = jwt.sign(payload, process.env.NEXTAUTH_SECRET!, { expiresIn: "1h" });
      
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: { 
    signIn: "/login",
    error: "/auth/error" 
  }, 
};