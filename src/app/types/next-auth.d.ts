import "next-auth"
import "next-auth/jwt"

declare module "next-auth" {
  interface User {
    id: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    user?: {
      role: string;
      email: string;
      name: string;
    };
    token?: string;
  }

  interface Session {
    user?: {
      role: string;
      email: string;
      name: string;
    };
    token?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    user?: {
      role: string;
      email: string;
      name: string;
    };
    token?: string;
  }
}