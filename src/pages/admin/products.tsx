import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { fetchProducts } from '../../api/admin';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorNotification from '../../components/ErrorNotification';
import { Product } from '../../types';
import { useTranslation } from 'next-i18next';

const AdminProductsPage: React.FC = () => {
  const { t } = useTranslation('admin');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorNotification message={error} />;

  return (
    <AdminLayout>
      <div className="admin-products p-4">
        <h1 className="text-2xl font-bold" aria-label={t('manageProducts')}>{t('manageProducts')}</h1>
        <ul>
          {products.map(product => (
            <li key={product.id} className="product-item">
              {product.name} - {product.price}
            </li>
          ))}
        </ul>
      </div>
    </AdminLayout>
  );
};

export default AdminProductsPage;
