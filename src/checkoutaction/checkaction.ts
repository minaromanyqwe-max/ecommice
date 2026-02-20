"use server"

import { Getmytoken } from "@/app/types/ulitilty/Gettoken";
import { checkoutType } from "@/schema/checkout";

export async function checkPayment(cardid: string, formValues: checkoutType, url: string) {
    const token = await Getmytoken();
    if (!token) throw new Error("you are not authenticated")
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cardid}?url=${url}`, {
        method: "POST",
        headers: {
            "token": `${token}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            shippingAddress: formValues,
        })
    })
    const data = await res.json();
    console.log("Stripe Session Data:", data);
    return data;
}