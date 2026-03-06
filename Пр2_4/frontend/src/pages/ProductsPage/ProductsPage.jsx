import React, { useState, useEffect } from 'react';
import './ProductsPage.scss';
import ProductsList from '../../components/ProductsList';
import ProductModal from '../../components/ProductModal';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../../api';

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('create');
    const [editingProduct, setEditingProduct] = useState(null);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const response = await getProducts();
            setProducts(response.data);
        } catch (error) {
            alert('Ошибка загрузки');
        } finally {
            setLoading(false);
        }
    };

    const openCreateModal = () => {
        setModalMode('create');
        setEditingProduct(null);
        setModalOpen(true);
    };

    const openEditModal = (product) => {
        setModalMode('edit');
        setEditingProduct(product);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditingProduct(null);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Удалить товар?')) return;
        
        try {
            await deleteProduct(id);
            setProducts(products.filter(p => p.id !== id));
        } catch (error) {
            alert('Ошибка удаления');
        }
    };

    const handleSubmit = async (productData) => {
        try {
            if (modalMode === 'create') {
                const response = await createProduct(productData);
                setProducts([...products, response.data]);
            } else {
                const response = await updateProduct(productData.id, productData);
                setProducts(products.map(p => 
                    p.id === productData.id ? response.data : p
                ));
            }
            closeModal();
        } catch (error) {
            alert('Ошибка сохранения');
        }
    };

    return (
        <div className="page">
            <header className="header">
                <h1>Мой магазин</h1>
                <button className="btn btn--primary" onClick={openCreateModal}>
                    + Добавить товар
                </button>
            </header>

            <main className="main">
                {loading ? (
                    <div className="loading">Загрузка...</div>
                ) : (
                    <ProductsList 
                        products={products}
                        onEdit={openEditModal}
                        onDelete={handleDelete}
                    />
                )}
            </main>

            {modalOpen && (
                <ProductModal
                    mode={modalMode}
                    product={editingProduct}
                    onClose={closeModal}
                    onSubmit={handleSubmit}
                />
            )}
        </div>
    );
}