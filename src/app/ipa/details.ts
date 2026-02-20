
export default async function Prod(details: string) {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${details}`, { method: "GET" })
    const { data } = await res.json()
    console.log(data);
    return data;
}
