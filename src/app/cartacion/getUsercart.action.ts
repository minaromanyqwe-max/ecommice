"use server"
import { Getmytoken } from "../types/ulitilty/Gettoken";

export async function GetUsercart() {
  const token = await Getmytoken()
  if (!token) return { status: "unauthorized", data: { products: [] } }

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "GET",
    headers: {
      token: `${token}`,
      "content-type": "application/json"
    }
  })

  const payload = await res.json()
  return payload
}
