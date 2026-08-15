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
                .catch((error) => {

                    console.log(error.message);

                });

        });

        return Promise.all(reviewPromises);

    })

    .then(() => {

        return fetchSalesReport();

    })
    .then((report) => {

        console.log("Sales Report:");

        console.log(report);

    })

    .catch((error) => {

        console.log(error.message);

    })

    .finally(() => {

        console.log("All API calls have been attempted.");

    });