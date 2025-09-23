import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { JWT } from "next-auth/jwt";
import { Account, Profile, Session } from "next-auth";
import jwt from "jsonwebtoken";

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: {
    strategy: "jwt",
  },
  jwt: { secret: process.env.NEXTAUTH_SECRET },
  callbacks: {
    async jwt({
      token,
      account,
      profile,
    }: {
      token: JWT;
      account?: Account | null;
      profile?: Profile;
    }) {
      if (account && profile) {
  token.email = profile.email;
  token.name = profile.name;
  // safe access using optional chaining instead of "as any"
        token.picture = (profile as { picture?: string })?.picture ?? null;
}
      return token;
    },
    async session({
      session,
      token,
    }: {
      session: Session;
      token: JWT;
    }) {
      session.user.email = token.email ?? null;
      session.user.name = token.name ?? null;
      session.user.image = token.picture ?? null;

      // re-sign access token
const { exp: _exp, iat: _iat, ...payload } = token; // tell ESLint "I’m ignoring"
      session.accessToken = jwt.sign(payload, process.env.NEXTAUTH_SECRET!, {
        expiresIn: "1h",
      });
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/home",
  },
};
