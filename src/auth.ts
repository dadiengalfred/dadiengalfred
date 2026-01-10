import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [Google],
  callbacks: {
    async signIn({ user }) {
      const allowedEmail = process.env.ADMIN_EMAIL;
      if (user.email === allowedEmail) {
        return true;
      }
      return false; // Blocks sign in for unauthorized emails
    },
  },
  pages: {
    signIn: "/login",
  },
});
