"use server"
import { decode } from "next-auth/jwt";
import { cookies } from 'next/headers';

export async function Getmytoken() {
  const decodetoken = (await cookies()).get("next-auth.session-token")?.value || (await cookies()).get("__Secure-next-auth.session-token")?.value
  if (!decodetoken) return null
  const token = await decode({ token: decodetoken, secret: process.env.AUTH_SECRET! })
  console.log(token?.token);
  return token?.token;
}
