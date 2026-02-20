"use server"
import { Getmytoken } from "../types/ulitilty/Gettoken";

export async function Removemcartclear() {
  const token = await Getmytoken()
  if (!token) return { status: "unauthorized" }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
    method: "DELETE",
    headers: {
      token: `${token}`,
      "content-type": "application/json"
    }
  })
  const payload = await res.json()
  return payload

}