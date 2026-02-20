import { Category } from "../types/product.type";

export default async function CatgoriesSlider(): Promise<Category[]> {
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/categories`, { method: "GET", next: { revalidate: 30 } })
    const { data } = await response.json()

    return data;
}
