# Design Decisions

## Architecture

The project follows the MVC (Model–View–Controller) pattern.

```
Routes
    ↓
Controllers
    ↓
Models
    ↓
MongoDB
```

Business logic that can be reused is placed inside utility files to keep controllers small and maintainable.

---

## Folder Organization

### config/

Contains database connection logic.

---

### models/

Contains MongoDB schemas for User and Cart.

---

### controllers/

Responsible for handling requests, validations, and responses.

Controllers delegate reusable logic to utility functions whenever possible.

---

### routes/

Defines API endpoints and maps them to controllers.

---

### middleware/

Contains reusable middleware including centralized error handling.

---

### utils/

Contains helper functions including:

- asyncHandler
- API response formatter
- Discount calculation
- Cart helper functions

---

## Database Design

### User

Stores:

- Name
- Email

Email is unique to avoid duplicate users.

---

### Cart

Each cart contains:

- User reference
- Status
- Items
- Expiration timestamp

Each cart item stores:

- Product ID
- Product Name
- Category
- Price
- Quantity

---

## Indexing Strategy

### User Index

Unique index on email.

Purpose:

Prevent duplicate user registration.

---

### Cart Index

Index on userId.

Purpose:

Fast lookup of a user's active cart.

---

### Partial Unique Index

Only one ACTIVE cart can exist per user.

This prevents accidental creation of multiple active carts.

---

### TTL Index

MongoDB automatically removes expired carts.

Benefits:

- Database cleanup
- Reduced storage usage
- Automatic lifecycle management

---

## Promotional Pricing Strategy

Checkout calculations are separated into a dedicated utility:

```
utils/discountCalculator.js
```

The controller only fetches data and delegates pricing calculations.

This improves maintainability and makes future promotional campaigns easier to implement.

---

## Checkout Flow

1. Validate User ID
2. Verify user exists
3. Fetch ACTIVE cart
4. Calculate subtotal
5. Count products and categories
6. Apply tier discount
7. Apply diversity bonus
8. Apply reward bonus
9. Return checkout summary

---

## Validation Strategy

Validation is performed at multiple levels.

### Request Validation

- Required fields
- ObjectId validation

### Database Validation

- Required schema fields
- Email uniqueness
- Enum validation
- Numeric constraints

---

## Error Handling

The project uses:

- asyncHandler
- Centralized API response format
- Global error handler

This ensures consistent responses throughout the application.

---

## Assumptions

- Every product has a valid price.
- Product IDs are unique.
- A user can have only one ACTIVE cart.
- Checkout does not create an order.
- Authentication is outside the assignment scope.

---

## Engineering Decisions

The following decisions were made to improve maintainability:

- Separation of routes, controllers, and utilities
- Reusable helper functions
- Centralized constants
- MongoDB indexes for performance
- TTL for automatic cart cleanup
- Standardized API response format
- Thin controllers with business logic delegated to utilities

These decisions make the application easier to extend and maintain while keeping the codebase clean.