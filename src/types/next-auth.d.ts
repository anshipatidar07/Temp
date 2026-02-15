import NextAuth, { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      adminId?: string;
      isSuperAdmin?: boolean; // We add this custom property
    } & DefaultSession["user"];
    accessToken?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    adminId?: string;
    isSuperAdmin?: boolean;
    accessToken?: string;
  }
}