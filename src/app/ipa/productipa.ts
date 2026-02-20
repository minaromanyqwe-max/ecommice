import { product } from "../types/product.type";

export default async function Prodectapi(): Promise<product[]> {
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products`, { method: "GET" })
    const { data } = await response.json()

    return data;
}
