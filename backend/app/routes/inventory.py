from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database.config import get_db
from app.models.product import Product
from app.schemas import InventoryUpdateRequest, InventoryResponse

router = APIRouter(prefix="/inventory", tags=["inventory"])

@router.get("/", response_model=list[InventoryResponse])
def get_inventory(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """Get current inventory for all products"""
    products = db.query(Product).offset(skip).limit(limit).all()
    return [
        {
            "product_id": p.id,
            "sku": p.sku,
            "name": p.name,
            "current_stock": p.quantity_in_stock,
            "updated_at": p.updated_at
        }
        for p in products
    ]

@router.get("/{product_id}", response_model=InventoryResponse)
def get_product_inventory(product_id: int, db: Session = Depends(get_db)):
    """Get inventory for a specific product"""
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    
    return {
        "product_id": product.id,
        "sku": product.sku,
        "name": product.name,
        "current_stock": product.quantity_in_stock,
        "updated_at": product.updated_at
    }

@router.put("/{product_id}", response_model=InventoryResponse)
def update_inventory(product_id: int, update: InventoryUpdateRequest, db: Session = Depends(get_db)):
    """Adjust inventory for a product"""
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    
    # Validate new stock level
    new_stock = product.quantity_in_stock + update.adjustment
    if new_stock < 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid adjustment. Would result in negative stock. Current: {product.quantity_in_stock}, Adjustment: {update.adjustment}"
        )
    
    product.quantity_in_stock = new_stock
    db.commit()
    db.refresh(product)
    
    return {
        "product_id": product.id,
        "sku": product.sku,
        "name": product.name,
        "current_stock": product.quantity_in_stock,
        "updated_at": product.updated_at
    }
