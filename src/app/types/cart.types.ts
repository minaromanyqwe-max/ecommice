export interface CartItem {
    count: number;
    price: number;
    product: {
        id: string;
        title: string;
        imageCover: string;
        price: number;
    };
}

export interface CartResponse {
    status: string;
    data: {
        products: CartItem[];
        [key: string]: unknown;
    };
}
