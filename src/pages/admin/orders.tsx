import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { fetchOrders } from '../../api/admin';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorNotification from '../../components/ErrorNotification';
import { Order } from '../../types';
import { useTranslation } from 'next-i18next';

const AdminOrdersPage: React.FC = () => {
  const { t } = useTranslation('admin');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders()
      .then(setOrders)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorNotification message={error} />;

  return (
    <AdminLayout>
      <div className="admin-orders p-4">
        <h1 className="text-2xl font-bold" aria-label={t('manageOrders')}>{t('manageOrders')}</h1>
        <ul>
          {orders.map(order => (
            <li key={order.id} className="order-item">
              Order #{order.id} - {order.status}
            </li>
          ))}
        </ul>
      </div>
    </AdminLayout>
  );
};

export default AdminOrdersPage;
