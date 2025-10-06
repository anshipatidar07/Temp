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
        // console.log("profile")
        token.email = profile.email;
        token.name = profile.name;
        // safe access using optional chaining instead of "as any"
        token.picture = (profile as { picture?: string })?.picture ?? null;
        // --- NEW LOGIC FOR ADMIN ID ---
        if (profile.email) {
          // Here, you would call your backend API to check/create the admin and get the adminId
          // For example:
          console.log("hi");
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/admin/login`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
      email: profile.email,
      fullName: profile.name, // Assuming profile.name is available
     }),
            }
          );
          const data = await response.json();
        console.log("teh data is: ",data);
          if (data) {
            token.adminId =  token.adminId = data.adminId;
          } else {
            console.error("Failed to get adminId from backend.");
          }
        }
        // --- END NEW LOGIC ---
      }

    
        console.log("the id is: ", token.adminId);
       

      return token;
    },

    async session({ session, token }: { session: Session; token: JWT }) {

      session.user.email = token.email ?? null;
      session.user.name = token.name ?? null;
      session.user.image = token.picture ?? null;
      session.user.adminId = token.adminId as string; // Add adminId to session
     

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
