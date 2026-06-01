# API Documentation

## Base URL
- **Development**: `http://localhost:8000`
- **Production**: `https://api.yourdomain.com`

## Authentication
Currently, no authentication is required. For production, JWT token authentication should be implemented.

---

## Products API

### Create Product
**POST** `/products/`

Request:
```json
{
  "sku": "PROD001",
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 1299.99,
  "quantity_in_stock": 50
}
```

Response (201):
```json
{
  "id": 1,
  "sku": "PROD001",
  "name": "Laptop",
  "description": "High-performance laptop",
  "price": 1299.99,
  "quantity_in_stock": 50,
  "created_at": "2024-01-15T10:30:00",
  "updated_at": "2024-01-15T10:30:00"
}
```

### Get All Products
**GET** `/products/?skip=0&limit=100`

Response (200):
```json
[
  {
    "id": 1,
    "sku": "PROD001",
    "name": "Laptop",
    "price": 1299.99,
    "quantity_in_stock": 50,
    "created_at": "2024-01-15T10:30:00",
    "updated_at": "2024-01-15T10:30:00"
  }
]
```

### Get Product by ID
**GET** `/products/{id}`

Response (200):
```json
{
  "id": 1,
  "sku": "PROD001",
  "name": "Laptop",
  "price": 1299.99,
  "quantity_in_stock": 50,
  "created_at": "2024-01-15T10:30:00",
  "updated_at": "2024-01-15T10:30:00"
}
```

### Get Product by SKU
**GET** `/products/sku/{sku}`

Response (200): Same as above

### Update Product
**PUT** `/products/{id}`

Request:
```json
{
  "name": "Gaming Laptop",
  "price": 1499.99,
  "quantity_in_stock": 45
}
```

Response (200): Updated product object

### Delete Product
**DELETE** `/products/{id}`

Response (204): No content

---

## Customers API

### Create Customer
**POST** `/customers/`

Request:
```json
{
  "email": "john@example.com",
  "name": "John Doe",
  "phone": "555-1234",
  "address": "123 Main St",
  "city": "New York",
  "postal_code": "10001"
}
```

Response (201):
```json
{
  "id": 1,
  "email": "john@example.com",
  "name": "John Doe",
  "phone": "555-1234",
  "address": "123 Main St",
  "city": "New York",
  "postal_code": "10001",
  "created_at": "2024-01-15T10:30:00",
  "updated_at": "2024-01-15T10:30:00"
}
```

### Get All Customers
**GET** `/customers/?skip=0&limit=100`

Response (200): List of customer objects

### Get Customer by ID
**GET** `/customers/{id}`

Response (200): Customer object

### Get Customer by Email
**GET** `/customers/email/{email}`

Response (200): Customer object

### Update Customer
**PUT** `/customers/{id}`

Request:
```json
{
  "phone": "555-5678",
  "city": "Boston"
}
```

Response (200): Updated customer object

### Delete Customer
**DELETE** `/customers/{id}`

Response (204): No content

---

## Orders API

### Create Order
**POST** `/orders/`

Request:
```json
{
  "customer_id": 1,
  "items": [
    {
      "product_id": 1,
      "quantity": 2
    },
    {
      "product_id": 2,
      "quantity": 1
    }
  ]
}
```

Response (201):
```json
{
  "id": 1,
  "customer_id": 1,
  "order_date": "2024-01-15T10:30:00",
  "status": "pending",
  "total_amount": 2999.97,
  "items": [
    {
      "id": 1,
      "product_id": 1,
      "quantity": 2,
      "unit_price": 1299.99,
      "subtotal": 2599.98,
      "created_at": "2024-01-15T10:30:00"
    }
  ],
  "created_at": "2024-01-15T10:30:00",
  "updated_at": "2024-01-15T10:30:00"
}
```

**Error Response (400)** - Insufficient Stock:
```json
{
  "detail": "Insufficient stock for product PROD001. Available: 10, Requested: 20"
}
```

### Get All Orders
**GET** `/orders/?skip=0&limit=100`

Response (200): List of order objects

### Get Order by ID
**GET** `/orders/{id}`

Response (200): Order object with items

### Get Customer Orders
**GET** `/orders/customer/{customer_id}`

Response (200): List of customer's orders

### Update Order Status
**PUT** `/orders/{id}`

Request:
```json
{
  "status": "shipped"
}
```

Valid status values: `pending`, `confirmed`, `shipped`, `delivered`, `cancelled`

Response (200): Updated order object

### Delete Order
**DELETE** `/orders/{id}`

Note: Deleting an order restores inventory

Response (204): No content

---

## Inventory API

### Get All Inventory
**GET** `/inventory/?skip=0&limit=100`

Response (200):
```json
[
  {
    "product_id": 1,
    "sku": "PROD001",
    "name": "Laptop",
    "current_stock": 50,
    "updated_at": "2024-01-15T10:30:00"
  }
]
```

### Get Product Inventory
**GET** `/inventory/{product_id}`

Response (200):
```json
{
  "product_id": 1,
  "sku": "PROD001",
  "name": "Laptop",
  "current_stock": 50,
  "updated_at": "2024-01-15T10:30:00"
}
```

### Update Inventory
**PUT** `/inventory/{product_id}`

Request:
```json
{
  "adjustment": 10,
  "reason": "Stock received"
}
```

Response (200):
```json
{
  "product_id": 1,
  "sku": "PROD001",
  "name": "Laptop",
  "current_stock": 60,
  "updated_at": "2024-01-15T10:35:00"
}
```

---

## Error Responses

### 400 - Bad Request
```json
{
  "detail": "SKU must be unique"
}
```

### 404 - Not Found
```json
{
  "detail": "Product not found"
}
```

### 422 - Validation Error
```json
{
  "detail": [
    {
      "loc": ["body", "price"],
      "msg": "ensure this value is greater than 0",
      "type": "value_error.number.not_gt"
    }
  ]
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 204 | No Content - Successful deletion |
| 400 | Bad Request - Invalid input |
| 404 | Not Found - Resource not found |
| 422 | Unprocessable Entity - Validation error |
| 500 | Internal Server Error |

---

## Rate Limiting
Currently no rate limiting. For production, implement rate limiting using tools like `slowapi`.

---

## Business Rules

1. **SKU Uniqueness**: Each product SKU must be unique
   - Attempting to create with duplicate SKU returns 400 error

2. **Email Uniqueness**: Each customer email must be unique
   - Attempting to create with duplicate email returns 400 error

3. **Stock Validation**: Orders cannot be created with insufficient inventory
   - Attempting to order more than available returns 400 error with detail

4. **Automatic Adjustment**: Stock is automatically reduced when orders are placed
   - No manual adjustment needed for order items

5. **Stock Restoration**: Deleting an order restores inventory
   - Product stock is increased by order quantity

6. **Positive Prices**: Product prices must be greater than 0
   - Validation at API level prevents zero/negative prices

---

## Testing with cURL

```bash
# Create a product
curl -X POST http://localhost:8000/products/ \
  -H "Content-Type: application/json" \
  -d '{
    "sku": "PROD001",
    "name": "Laptop",
    "price": 1299.99,
    "quantity_in_stock": 50
  }'

# Get all products
curl http://localhost:8000/products/

# Create a customer
curl -X POST http://localhost:8000/customers/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "name": "John Doe"
  }'

# Create an order
curl -X POST http://localhost:8000/orders/ \
  -H "Content-Type: application/json" \
  -d '{
    "customer_id": 1,
    "items": [{"product_id": 1, "quantity": 2}]
  }'
```

---

## Interactive API Documentation

Access Swagger UI at: `http://localhost:8000/docs`

This provides an interactive interface to:
- View all endpoints
- See request/response schemas
- Try out API calls directly
- View live documentation
