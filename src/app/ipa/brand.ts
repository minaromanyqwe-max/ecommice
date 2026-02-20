// جلب كل الماركات
export async function Brand() {
    try {
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`);
        const response = await res.json();
        return response.data || [];
    } catch (error) {
        return [];
    }
}

// جلب تفاصيل ماركة واحدة
export async function getBrandDetails(id: string) {
    try {
        const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${id}`);
        const response = await res.json();
        return response.data;
    } catch (error) {
        return null;
    }
}