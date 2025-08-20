import React from 'react';
import AdminLayout from '../components/AdminLayout';
import Link from 'next/link';
import { useTranslation } from 'next-i18next';

const AdminDashboard: React.FC = () => {
  const { t } = useTranslation('admin');

  return (
    <AdminLayout>
      <div className="admin-dashboard p-4">
        <h1 className="text-2xl font-bold" aria-label={t('adminDashboard')}>{t('adminDashboard')}</h1>
        <ul className="admin-links">
          <li><Link href="/admin/users"><a>{t('manageUsers')}</a></Link></li>
          <li><Link href="/admin/products"><a>{t('manageProducts')}</a></Link></li>
          <li><Link href="/admin/orders"><a>{t('manageOrders')}</a></Link></li>
          <li><Link href="/admin/analytics"><a>{t('viewAnalytics')}</a></Link></li>
        </ul>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
