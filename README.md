# Lab.2: Promises and Error Handling Challenge

## Overview

This lab demonstrates how to use Promises in TypeScript to simulate asynchronous API calls while implementing proper error handling. The application fetches a product catalog, retrieves product reviews, and displays a sales report using Promise chaining, custom error classes, and error handling methods.

---

## Critical Thinking Questions

### 1. Why is it important to handle errors for each individual API call rather than just at the end of the promise chain?

Handling errors for each individual API call helps identify exactly which request failed. This makes debugging easier and allows the application to continue running when possible instead of stopping the entire process because of a single failed request.

---

### 2. How does using custom error classes improve debugging and error identification?

Custom error classes make it easier to identify the type of error that occurred, such as a network error or a data error. This allows developers to handle different problems appropriately and makes debugging faster and more organized.

---

### 3. When might a retry mechanism be more effective than an immediate failure response?

A retry mechanism is useful when an error is temporary, such as a brief network interruption or a server that is temporarily unavailable. Retrying the request can allow the operation to succeed without requiring the user to manually try again.