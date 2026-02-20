"use server"
import { Getmytoken } from "../types/ulitilty/Gettoken";

export async function Cartmyaction(id: string) {
    const token = await Getmytoken()
    if (!token) {
        return { status: "unauthorized" }
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
        method: "POST",
        headers: {
            token: `${token}`,
            "content-type": "application/json"
        },
        body: JSON.stringify({ productId: id })
    })

    const payload = await res.json()
    return payload
}
