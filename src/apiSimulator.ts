import { NetworkError, DataError } from "./errors";

export function fetchProductCatalog(): Promise<
    { id: number; name: string; price: number }[]
> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                const products = [
                    { id: 1, name: "Laptop", price: 1200 },
                    { id: 2, name: "Headphones", price: 200 }
                ];

                if (!products[0].name || !products[0].price) {
                    reject(new DataError("Product data is missing"));
                    return;
                }

                resolve(products);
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

export function fetchSalesReport(): Promise<{
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve({
                    totalSales: 5000,
                    unitsSold: 25,
                    averagePrice: 200
                });
            } else {
                reject(new NetworkError("Failed to fetch sales report"));
            }
        }, 1000);
    });
}