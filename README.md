# Inventory & Order Management System

A complete full-stack application for managing products, customers, orders, and inventory. Built with FastAPI (Backend), React (Frontend), PostgreSQL (Database), and containerized with Docker.

## Features

### 🛍️ Product Management
- Add, edit, and delete products
- Unique SKU validation
- Track product pricing and inventory
- Real-time stock monitoring

### 👥 Customer Management
- Add and manage customers
- Unique email validation
- Store customer contact information
- Track customer orders and history

### 📦 Order Management
- Create orders with multiple items
- Automatic stock reduction on order placement
- Prevent orders with insufficient inventory
- Track order status (Pending, Confirmed, Shipped, Delivered, Cancelled)
- View order history and details

### 📊 Inventory Management
- Real-time inventory tracking
- Stock level adjustments
- Inventory validation for orders
- Stock restoration on order deletion

## Tech Stack

### Backend
- **Framework**: FastAPI
- **Database**: PostgreSQL
- **ORM**: SQLAlchemy
- **Validation**: Pydantic
- **Server**: Uvicorn

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router
- **HTTP Client**: Axios
- **Styling**: CSS3

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **Database**: PostgreSQL (containerized)

## Project Structure

```
Inventory & Order Management System/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   │   ├── product.py
│   │   │   ├── customer.py
│   │   │   └── order.py
│   │   ├── routes/
│   │   │   ├── products.py
│   │   │   ├── customers.py
│   │   │   ├── orders.py
│   │   │   └── inventory.py
│   │   ├── database/
│   │   │   └── config.py
│   │   ├── schemas.py
│   │   └── main.py
│   ├── main.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   ├── Dockerfile
│   └── index.html
├── docker-compose.yml
├── .env
└── README.md
```

## Getting Started

### Prerequisites
- Docker
- Docker Compose
- OR (for local development)
  - Python 3.11+
  - Node.js 18+
  - PostgreSQL 15+

### Using Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Inventory & Order Management System"
   ```

2. **Start all services**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

### Local Development Setup

#### Backend Setup

1. **Create Python virtual environment**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```

4. **Update database connection in `.env`**
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/inventory_db
   DEBUG=True
   ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
   ```

5. **Run the backend**
   ```bash
   python main.py
   ```
   Backend will be available at `http://localhost:8000`

#### Frontend Setup

1. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Create `.env` file** (if needed)
   ```bash
   VITE_API_BASE_URL=http://localhost:8000
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```
   Frontend will be available at `http://localhost:3000`

## API Endpoints

### Products
- `GET /products/` - Get all products
- `GET /products/{id}` - Get product by ID
- `GET /products/sku/{sku}` - Get product by SKU
- `POST /products/` - Create product
- `PUT /products/{id}` - Update product
- `DELETE /products/{id}` - Delete product

### Customers
- `GET /customers/` - Get all customers
- `GET /customers/{id}` - Get customer by ID
- `GET /customers/email/{email}` - Get customer by email
- `POST /customers/` - Create customer
- `PUT /customers/{id}` - Update customer
- `DELETE /customers/{id}` - Delete customer

### Orders
- `GET /orders/` - Get all orders
- `GET /orders/{id}` - Get order by ID
- `GET /orders/customer/{customer_id}` - Get customer orders
- `POST /orders/` - Create order
- `PUT /orders/{id}` - Update order status
- `DELETE /orders/{id}` - Delete order (restores inventory)

### Inventory
- `GET /inventory/` - Get all inventory
- `GET /inventory/{product_id}` - Get product inventory
- `PUT /inventory/{product_id}` - Adjust inventory

## Business Rules

1. **Unique SKUs**: Each product must have a unique SKU
2. **Unique Emails**: Each customer must have a unique email
3. **Stock Validation**: Orders cannot be created with insufficient inventory
4. **Automatic Adjustment**: Stock is automatically reduced when orders are placed
5. **Stock Restoration**: Stock is restored when orders are deleted
6. **Price Validation**: Product prices must be positive

## API Documentation

Interactive API documentation is available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@host:5432/inventory_db
DEBUG=True
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
PORT=8000
```

### Frontend
```
VITE_API_BASE_URL=http://localhost:8000
```

## Database Schema

### Products Table
- id (Integer, PK)
- sku (String, Unique)
- name (String)
- description (String)
- price (Float)
- quantity_in_stock (Integer)
- created_at (DateTime)
- updated_at (DateTime)

### Customers Table
- id (Integer, PK)
- email (String, Unique)
- name (String)
- phone (String)
- address (String)
- city (String)
- postal_code (String)
- created_at (DateTime)
- updated_at (DateTime)

### Orders Table
- id (Integer, PK)
- customer_id (Integer, FK)
- order_date (DateTime)
- status (Enum)
- total_amount (Float)
- created_at (DateTime)
- updated_at (DateTime)

### OrderItems Table
- id (Integer, PK)
- order_id (Integer, FK)
- product_id (Integer, FK)
- quantity (Integer)
- unit_price (Float)
- subtotal (Float)
- created_at (DateTime)

## Docker Images

### Building Images for Deployment

**Backend Image**
```bash
cd backend
docker build -t inventory-management-backend:1.0 .
docker push <your-registry>/inventory-management-backend:1.0
```

**Frontend Image**
```bash
cd frontend
docker build -t inventory-management-frontend:1.0 .
docker push <your-registry>/inventory-management-frontend:1.0
```

## Production Deployment

### Environment Variables for Production
- Set `DEBUG=False`
- Update `ALLOWED_ORIGINS` with production URLs
- Use strong database credentials
- Set proper `DATABASE_URL` pointing to production database

### Deployment Options
1. **Heroku** (with Procfile)
2. **AWS EC2** (with Docker)
3. **DigitalOcean** (with Docker)
4. **Vercel** (Frontend only)
5. **Render** (Full stack)

## Testing

### Test Data Insertion

You can insert test data through the API:

```bash
# Create a product
curl -X POST http://localhost:8000/products/ \
  -H "Content-Type: application/json" \
  -d '{
    "sku": "PROD001",
    "name": "Product 1",
    "price": 99.99,
    "quantity_in_stock": 50
  }'

# Create a customer
curl -X POST http://localhost:8000/customers/ \
  -H "Content-Type: application/json" \
  -d '{
    "email": "customer@example.com",
    "name": "John Doe"
  }'

# Create an order
curl -X POST http://localhost:8000/orders/ \
  -H "Content-Type: application/json" \
  -d '{
    "customer_id": 1,
    "items": [
      {
        "product_id": 1,
        "quantity": 5
      }
    ]
  }'
```

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check DATABASE_URL is correct
- Verify database credentials

### Port Already in Use
```bash
# Find and kill process on port 8000
lsof -i :8000
kill -9 <PID>

# Or use different port
PORT=8001 python main.py
```

### CORS Issues
- Update ALLOWED_ORIGINS in `.env`
- Ensure backend and frontend URLs are correct

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see LICENSE file for details.

## Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ for inventory management**
