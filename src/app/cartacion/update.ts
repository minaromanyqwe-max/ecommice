"use server"
import { Getmytoken } from "../types/ulitilty/Gettoken";

export async function Updetecart(id: string, count: string) {
  const token = await Getmytoken()
  if (!token) return { status: "unauthorized" }
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
    method: "PUT",
    headers: {
      token: `${token}`,
      "content-type": "application/json"
    }, body: JSON.stringify({
      count
    })
  })
  const payload = await res.json()
  return payload

}
