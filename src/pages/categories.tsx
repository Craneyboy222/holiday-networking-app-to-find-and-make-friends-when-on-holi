import React, { useState, useEffect } from 'react';
import { fetchCategories } from '../api/categories';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorNotification from '../components/ErrorNotification';
import { Category } from '../types';
import Link from 'next/link';
import { useTranslation } from 'next-i18next';

const CategoriesPage: React.FC = () => {
  const { t } = useTranslation('categories');
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorNotification message={error} />;

  return (
    <div className="categories-list p-4">
      <h1 className="text-2xl font-bold" aria-label={t('categories')}>{t('categories')}</h1>
      <ul>
        {categories.map(category => (
          <li key={category.id} className="category-item">
            <Link href={`/categories/${category.id}`}><a>{category.name}</a></Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoriesPage;
