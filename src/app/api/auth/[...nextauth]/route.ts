 

// import NextAuth, { NextAuthOptions, Session } from "next-auth";
// import GoogleProvider from "next-auth/providers/google";
// import { JWT } from "next-auth/jwt"; // for jwt callback
// import { Account, Profile } from "next-auth"; // for account & profile
// import jwt from "jsonwebtoken"; // 👈 use import, not require

// export const authOptions: NextAuthOptions = {
//   providers: [
//     GoogleProvider({
//       clientId: process.env.GOOGLE_CLIENT_ID!,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//     }),
//   ],
//   session: {
//     strategy: "jwt",
//   },
//   jwt: { secret: process.env.NEXTAUTH_SECRET },
//   callbacks: {
//     async jwt({
//       token,
//       account,
//       profile,
//     }: {
//       token: JWT;
//       account?: Account | null;
//       profile?: Profile;
//     }) {
//       // First login: enrich JWT payload
//       if (account && profile) {
//         token.email = profile.email;
//         token.name = profile.name;
//         token.picture = (profile as any).picture; // Google provides picture
//       }
//       return token;
//     },

//     async session({
//       session,
//       token,
//     }: {
//       session: Session;
//       token: JWT;
//     }) {
//       session.user.email = token.email as string;
//       session.user.name = token.name as string;
//       session.user.image = token.picture as string;

//       // Explicitly sign a raw JWT
//       const { exp, iat, ...payload } = token;
//       session.accessToken = jwt.sign(payload, process.env.NEXTAUTH_SECRET!, {
//         expiresIn: "1h",
//       });

//       return session;
//     },
//   },
//   secret: process.env.NEXTAUTH_SECRET,
//   pages: {
//     signIn: "/home",
//   },
// };

// const handler = NextAuth(authOptions);
// export { handler as GET, handler as POST };

import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
