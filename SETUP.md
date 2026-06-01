# Setup and Installation Guide

## Quick Start (Docker Compose)

This is the **easiest** way to get the entire application running.

### Prerequisites
- Docker
- Docker Compose

### Steps

1. **Open PowerShell/Terminal** in the project directory

2. **Start all services**
   ```powershell
   docker-compose up --build
   ```

   This will:
   - Create a PostgreSQL database
   - Build and run the FastAPI backend
   - Build and run the React frontend

3. **Wait for services to be ready** (watch for messages like "Uvicorn running on...")

4. **Access the application**
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:8000
   - **API Docs**: http://localhost:8000/docs

5. **Stop services**
   ```powershell
   docker-compose down
   ```

---

## Local Development Setup

### Option 1: Windows PowerShell

#### Backend Setup

1. **Open PowerShell in `backend` folder**

2. **Create virtual environment**
   ```powershell
   python -m venv venv
   .\venv\Scripts\Activate
   ```

3. **Install dependencies**
   ```powershell
   pip install -r requirements.txt
   ```

4. **Make sure PostgreSQL is running** (or use Docker)
   ```powershell
   docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=password postgres:15-alpine
   ```

5. **Run backend**
   ```powershell
   python main.py
   ```
   Should show: `Uvicorn running on http://0.0.0.0:8000`

#### Frontend Setup

1. **Open PowerShell in `frontend` folder** (new window)

2. **Install dependencies**
   ```powershell
   npm install
   ```

3. **Start development server**
   ```powershell
   npm run dev
   ```
   Should show: `Local: http://localhost:3000`

4. **Open browser** to http://localhost:3000

---

## API Testing

### Using Swagger UI (Easiest)
- Go to http://localhost:8000/docs
- Test endpoints directly in browser

### Using cURL

```powershell
# Create a product
$body = @{
    sku = "PROD001"
    name = "Product 1"
    price = 99.99
    quantity_in_stock = 50
} | ConvertTo-Json

curl -X POST http://localhost:8000/products/ `
  -Header "Content-Type: application/json" `
  -Body $body

# Get all products
curl http://localhost:8000/products/

# Create a customer
$body = @{
    email = "customer@example.com"
    name = "John Doe"
    phone = "555-1234"
} | ConvertTo-Json

curl -X POST http://localhost:8000/customers/ `
  -Header "Content-Type: application/json" `
  -Body $body

# Create an order
$body = @{
    customer_id = 1
    items = @(
        @{
            product_id = 1
            quantity = 5
        }
    )
} | ConvertTo-Json

curl -X POST http://localhost:8000/orders/ `
  -Header "Content-Type: application/json" `
  -Body $body
```

---

## Deployment to Free Hosting

### Option 1: Render.com (Recommended for Full Stack)

1. **Push to GitHub**
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Sign up at https://render.com**

3. **Create PostgreSQL database**
   - Go to Dashboard > Databases > New
   - Copy DATABASE_URL

4. **Deploy Backend**
   - New > Web Service
   - Connect GitHub repo
   - Build Command: `pip install -r backend/requirements.txt`
   - Start Command: `cd backend && python main.py`
   - Add environment variables
   - Deploy

5. **Deploy Frontend**
   - New > Static Site
   - Connect GitHub repo
   - Build Command: `cd frontend && npm install && npm run build`
   - Publish Directory: `frontend/dist`
   - Deploy

### Option 2: Heroku (Will be discontinued soon)

1. **Install Heroku CLI**

2. **Create Procfile** in backend folder:
   ```
   web: python main.py
   ```

3. **Deploy**
   ```powershell
   heroku create your-app-name
   heroku config:set DATABASE_URL=postgresql://...
   git push heroku main
   ```

### Option 3: AWS EC2 + Docker

1. **Launch EC2 instance** (Ubuntu)

2. **Install Docker**
   ```bash
   sudo apt update
   sudo apt install docker.io docker-compose
   ```

3. **Clone repo and run**
   ```bash
   git clone your-repo
   cd your-project
   docker-compose up -d
   ```

---

## Docker Hub Deployment

### Build and Push Images

```powershell
# Login to Docker Hub
docker login

# Build backend image
cd backend
docker build -t yourusername/inventory-backend:1.0 .
docker push yourusername/inventory-backend:1.0

# Build frontend image
cd ../frontend
docker build -t yourusername/inventory-frontend:1.0 .
docker push yourusername/inventory-frontend:1.0
```

### Run from Docker Hub

```powershell
# Update docker-compose.yml to use your images:
# - yourusername/inventory-backend:1.0
# - yourusername/inventory-frontend:1.0

docker-compose up
```

---

## Environment Configuration

### Development (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/inventory_db
DEBUG=True
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
PORT=8000
VITE_API_BASE_URL=http://localhost:8000
```

### Production (.env)
```
DATABASE_URL=postgresql://user:secure_password@db-host:5432/inventory_db
DEBUG=False
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
PORT=8000
VITE_API_BASE_URL=https://api.yourdomain.com
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 8000 in use | `docker-compose down` or change PORT in .env |
| Port 3000 in use | Kill process: `Get-Process -Name node \| Stop-Process` |
| Database connection fails | Ensure PostgreSQL is running, check credentials |
| CORS errors | Update ALLOWED_ORIGINS in .env |
| npm not found | Install Node.js from nodejs.org |
| python not found | Install Python 3.11+ |

---

## Useful Commands

```powershell
# Docker
docker-compose up --build        # Build and start
docker-compose down              # Stop and remove
docker-compose logs -f           # View logs
docker ps                        # List running containers

# Backend
python main.py                   # Start backend
python -m pip install -r requirements.txt  # Install dependencies

# Frontend
npm install                      # Install dependencies
npm run dev                      # Start dev server
npm run build                    # Build for production
npm run preview                  # Preview production build
```

---

**Next Steps**: See README.md for API documentation and feature overview.
