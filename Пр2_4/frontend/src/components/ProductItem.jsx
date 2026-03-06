import React from 'react';
import './ProductItem.scss';

export default function ProductItem({ product, onEdit, onDelete }) {
    return (
        <div className="product-card">
            <div className="product-header">
                <h3>{product.name}</h3>
                <span className="category">{product.category}</span>
            </div>
            
            <p className="description">{product.description}</p>
            
            <div className="product-details">
                <span className="price">{product.price} ₽</span>
                <span className="stock">В наличии: {product.stock}</span>
            </div>
            
            <div className="product-actions">
                <button 
                    className="btn btn--edit"
                    onClick={() => onEdit(product)}
                >
                    Редакт.
                </button>
                <button 
                    className="btn btn--delete"
                    onClick={() => onDelete(product.id)}
                >
                    Удалить
                </button>
            </div>
        </div>
    );
}