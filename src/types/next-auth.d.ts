import NextAuth, { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
  user: {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    adminId?: string; // Add adminId to the user object in the session
   } & DefaultSession["user"];
  accessToken?: string; // 👈 custom field
}
}

interface JWT {
  id?: string;
  email?: string | null;
  name?: string | null;
  picture?: string | null;
  adminId?: string; // Add adminId to the JWT token
  eventId: string | null;
  accessToken?: string; // 👈 custom field
}
