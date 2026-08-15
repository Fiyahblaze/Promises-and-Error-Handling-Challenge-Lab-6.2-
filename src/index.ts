import {
    fetchProductCatalog,
    fetchProductReviews,
    fetchSalesReport
} from "./apiSimulator";

fetchProductCatalog()

    .then((products) => {

        console.log("Products:");

        console.log(products);

        const reviewPromises = products.map((product) => {

            return fetchProductReviews(product.id)

                .then((reviews) => {

                    console.log(`Reviews for ${product.name}:`);

                    console.log(reviews);

                })
                