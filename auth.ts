import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  callbacks: {
    async signIn({ user }) {
      // If no ADMIN_EMAIL is set, deny all (forces you to configure it)
      if (!ADMIN_EMAIL) return false;
      return user.email === ADMIN_EMAIL;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
});
