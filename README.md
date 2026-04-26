# Toy Store E-Commerce Application

A professional full-stack web application built for a Toy Store.

## Technology Stack
- **Frontend**: React (via Vite), React Router DOM, Context API, Vanilla CSS.
- **Backend**: Node.js, Express.js.
- **Database**: MySQL.
- **Authentication**: JWT & bcrypt.

## Features
- Complete modern UI with product catalog.
- Authentication (Login/Registration).
- Shopping Cart & Checkout flow.
- Order History view for users.
- Admin dashboard for adding products and managing orders.

## Setup Instructions

### 1. Database Setup
Ensure you have MySQL server running locally.
```bash
mysql -u root -p < database.sql
```
Alternatively, copy the contents of `database.sql` and execute them in your preferred MySQL GUI (e.g. phpMyAdmin, MySQL Workbench).

### 2. Backend Setup
1. Navigate to the `backend` directory.
2. Run `npm install`.
3. Ensure `.env` is configured properly (especially `DB_PASSWORD` if it's different from `root`).
4. Run `npm run dev` to start the backend server on `http://localhost:5000`.

### 3. Frontend Setup
1. Navigate to the `frontend` directory.
2. Run `npm install`.
3. Run `npm run dev` to start the frontend Vite server.
4. Open the displayed local URL in your browser.

## API Documentation (Basic)

### Auth Endpoints
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Authenticate a user & get token
- `GET /api/auth/profile` - Get logged-in user details

### Product Endpoints
- `GET /api/products` - Get all products
- `POST /api/products` - Create new product (Admin)

### Order Endpoints
- `POST /api/orders` - Place a new order (Protected)
- `GET /api/orders/myorders` - Get current user's orders (Protected)
- `GET /api/orders` - Get all global orders (Admin)
- `PUT /api/orders/:id/shipped` - Mark an order as shipped (Admin)
