# Reconstructed Shoes & Clothing E-commerce Backend

This is a reconstructed MVP backend, not a recovered copy of the lost original code/database.

## Setup
1. Install Node.js 20+.
2. Copy `.env.example` to `.env` and enter your PostgreSQL password in `DATABASE_URL`.
3. Run `npm install`.
4. Create a PostgreSQL database named `thread_and_sole`.
5. Run `npm run migrate` to create the tables.
6. Run `npm run dev` (or `npm start`).
7. Check `http://localhost:5000/health`.

Protected endpoints require `Authorization: Bearer <token>`.

## API
Auth: POST `/register`, POST `/login`, POST `/logout`, GET `/me`, POST `/become-vendor`.
Products: GET `/get-products`, GET `/get-product/:id`, GET `/get-vendor-products`, POST `/add-product`, POST `/delete-product`.
Cart: GET `/get-cart`, POST `/add-cart`, POST `/update-cart`, POST `/remove-cart`.
Wishlist: GET `/wishlist`, POST `/wishlist`.
Orders: POST `/checkout`, GET `/get-orders`, GET `/vendor-orders`, POST `/update-vendor-order`.

Checkout currently creates orders using pay-on-delivery/manual payment selection. Paystack is not integrated. Product images must be URLs; upload storage is not included. Before a production launch, add payment verification, email verification/password reset, stronger validation, logging and backups. Vendor order statuses are `pending`, `accepted`, `declined`, `processing`, `shipped`, `delivered`.
