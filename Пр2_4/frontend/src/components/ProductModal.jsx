import React, { useState, useEffect } from 'react';
import './ProductModal.scss';

export default function ProductModal({ mode, product, onClose, onSubmit }) {
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        description: '',
        price: '',
        stock: ''
    });

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || '',
                category: product.category || '',
                description: product.description || '',
                price: product.price || '',
                stock: product.stock || ''
            });
        }
    }, [product]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!formData.name || !formData.price) {
            alert('Заполните название и цену');
            return;
        }

        onSubmit({
            id: product?.id,
            ...formData,
            price: Number(formData.price),
            stock: Number(formData.stock) || 0
        });
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <h2>{mode === 'create' ? 'Новый товар' : 'Редактировать'}</h2>
                
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Название"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    
                    <input
                        type="text"
                        name="category"
                        placeholder="Категория"
                        value={formData.category}
                        onChange={handleChange}
                    />
                    
                    <textarea
                        name="description"
                        placeholder="Описание"
                        value={formData.description}
                        onChange={handleChange}
                        rows="3"
                    />
                    
                    <input
                        type="number"
                        name="price"
                        placeholder="Цена"
                        value={formData.price}
                        onChange={handleChange}
                    />
                    
                    <input
                        type="number"
                        name="stock"
                        placeholder="Количество на складе"
                        value={formData.stock}
                        onChange={handleChange}
                    />
                    
                    <div className="modal-actions">
                        <button type="button" onClick={onClose}>
                            Отмена
                        </button>
                        <button type="submit" className="btn--primary">
                            {mode === 'create' ? 'Создать' : 'Сохранить'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}