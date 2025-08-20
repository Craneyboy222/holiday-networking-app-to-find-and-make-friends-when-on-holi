import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { fetchAnalyticsData } from '../../api/admin';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorNotification from '../../components/ErrorNotification';
import { AnalyticsData } from '../../types';
import { useTranslation } from 'next-i18next';
import Chart from '../../components/Chart';

const AdminAnalyticsPage: React.FC = () => {
  const { t } = useTranslation('admin');
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAnalyticsData()
      .then(setAnalyticsData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorNotification message={error} />;

  return (
    <AdminLayout>
      <div className="admin-analytics p-4">
        <h1 className="text-2xl font-bold" aria-label={t('viewAnalytics')}>{t('viewAnalytics')}</h1>
        <Chart data={analyticsData} />
      </div>
    </AdminLayout>
  );
};

export default AdminAnalyticsPage;
