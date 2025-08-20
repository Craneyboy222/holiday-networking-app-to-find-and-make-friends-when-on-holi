import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import { fetchUsers } from '../../api/admin';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorNotification from '../../components/ErrorNotification';
import { User } from '../../types';
import { useTranslation } from 'next-i18next';

const AdminUsersPage: React.FC = () => {
  const { t } = useTranslation('admin');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers()
      .then(setUsers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorNotification message={error} />;

  return (
    <AdminLayout>
      <div className="admin-users p-4">
        <h1 className="text-2xl font-bold" aria-label={t('manageUsers')}>{t('manageUsers')}</h1>
        <ul>
          {users.map(user => (
            <li key={user.id} className="user-item">
              {user.username} - {user.email}
            </li>
          ))}
        </ul>
      </div>
    </AdminLayout>
  );
};

export default AdminUsersPage;
