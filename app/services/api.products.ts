import { Product } from "../types/products";

const BASE_URL = "https://fakestoreapi.com";

export async function getProducts() {
    const response = await fetch(`${BASE_URL}/products`);

    if (!response.ok) {
        console.error(response)
    }

    const data: Product[] = await response.json();

    return data;
}

export async function getProductById(id: string) {
    const response = await fetch(`${BASE_URL}/products/${id}`);

    if (!response.ok) {
        console.error(response)
    }

    const data: Product = await response.json();

    return data;
}
