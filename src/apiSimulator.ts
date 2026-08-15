import { NetworkError } from "./errors";

export function fetchProductCatalog(): Promise<
    { id: number; name: string; price: number }[]
> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve([
                    { id: 1, name: "Laptop", price: 1200 },
                    { id: 2, name: "Headphones", price: 200 }
                ]);
            } else {
                reject(new NetworkError("Failed to fetch product catalog"));
            }
        }, 1000);
    });
}
export function fetchProductReviews(productId: number): Promise<string[]> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve([
                    "Great product!",
                    "Worth the money."
                ]);
            } else {
                reject(
                    new NetworkError(
                        `Failed to fetch reviews for product ID ${productId}`
                    )
                );
            }
        }, 1500);
    });
}
