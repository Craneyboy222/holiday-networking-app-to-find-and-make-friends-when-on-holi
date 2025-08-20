import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { fetchOrderDetails } from '../../api/orders';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorNotification from '../../components/ErrorNotification';
import { Order } from '../../types';
import { useTranslation } from 'next-i18next';

const OrderDetailPage: React.FC = () => {
  const { t } = useTranslation('orders');
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchOrderDetails(id as string)
        .then(setOrder)
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorNotification message={error} />;

  return (
    <div className="order-detail p-4">
      <h1 className="text-2xl font-bold" aria-label={t('orderDetail')}>{t('orderDetail')}</h1>
      {order && (
        <div>
          <p>{t('orderId')}: {order.id}</p>
          <p>{t('orderDate')}: {order.date}</p>
          <p>{t('orderStatus')}: {order.status}</p>
          {/* Additional order details */}
        </div>
      )}
    </div>
  );
};

export default OrderDetailPage;
