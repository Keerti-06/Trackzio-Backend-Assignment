# Trackzio Shopping Cart Backend Assignment

## Overview

This project is a Node.js + Express + MongoDB backend application that simulates a shopping cart system with dynamic promotional pricing.

It supports multiple users, cart management, checkout summary generation, and an extensible discount engine. The project follows a clean MVC architecture with separation of concerns between routes, controllers, models, middleware, and utilities.

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript (ES6)

---

## Project Structure

```
Trackzio_Assignment
│
├── config
│   └── db.js
│
├── constants
│   └── cartStatus.js
│
├── controllers
│   ├── userController.js
│   ├── cartController.js
│   └── checkoutController.js
│
├── middleware
│   └── errorHandler.js
│
├── models
│   ├── User.js
│   └── Cart.js
│
├── routes
│   ├── userRoutes.js
│   ├── cartRoutes.js
│   └── checkoutRoutes.js
│
├── utils
│   ├── apiResponse.js
│   ├── asyncHandler.js
│   ├── cartHelpers.js
│   └── discountCalculator.js
│
├── postman
│
├── server.js
├── package.json
├── README.md
└── DESIGN.md
```

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Move into the project directory

```bash
cd Trackzio_Assignment
```

Install dependencies

```bash
npm install
```

Create a `.env` file

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/shopping_cart
```

Start MongoDB.

Run the server

```bash
npm run dev
```

---

## API Endpoints

### User APIs

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/users` | Create a new user |
| GET | `/users/:id` | Get user by ID |

---

### Cart APIs

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/cart/:userId/items` | Add item to cart |
| GET | `/cart/:userId` | Get active cart |
| PUT | `/cart/:userId/items/:productId` | Update item quantity |
| DELETE | `/cart/:userId/items/:productId` | Remove item |

---

### Checkout API

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/checkout/:userId` | Generate checkout summary |

---

## Promotional Discount Rules

### Tier-based Discount

| Cart Value | Discount |
|------------|----------|
| Less than ₹1000 | 0% |
| ₹1000 – ₹2999 | 5% |
| ₹3000 – ₹4999 | 10% |
| ₹5000 and above | 15% |

### Diversity Bonus

Additional **2% discount** when the cart contains **3 or more unique product categories**.

### Reward Bonus

Flat **₹100 discount** when the total quantity of items in the cart is **5 or more**.

---

## Feature X – Smart Cart Lifecycle Management

Each active cart is assigned an expiry timestamp.

MongoDB TTL indexing is used to automatically remove expired carts after 24 hours, preventing abandoned carts from occupying database storage indefinitely.

---

## Error Handling

The application returns consistent JSON responses.

Example Success Response

```json
{
  "success": true,
  "message": "User created successfully",
  "data": {}
}
```

Example Error Response

```json
{
  "success": false,
  "message": "User not found"
}
```

---

## Assumptions

- One ACTIVE cart is allowed per user.
- Product IDs are assumed to be unique.
- Prices are provided during item addition.
- Authentication is outside the scope of this assignment.
- Taxes and shipping charges are not considered.

---

## Future Improvements

- JWT Authentication
- Inventory validation
- Coupon management
- Payment gateway integration
- Order history
- Unit and integration tests

---

## Author

Kirti