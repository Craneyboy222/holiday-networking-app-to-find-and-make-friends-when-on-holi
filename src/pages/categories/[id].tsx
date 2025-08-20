import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { fetchCategoryDetails } from '../../api/categories';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorNotification from '../../components/ErrorNotification';
import { Category } from '../../types';
import { useTranslation } from 'next-i18next';

const CategoryDetailPage: React.FC = () => {
  const { t } = useTranslation('categories');
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchCategoryDetails(id as string)
        .then(setCategory)
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorNotification message={error} />;

  return (
    <div className="category-detail p-4">
      <h1 className="text-2xl font-bold" aria-label={t('categoryDetail')}>{t('categoryDetail')}</h1>
      {category && (
        <div>
          <p>{t('categoryName')}: {category.name}</p>
          <p>{t('categoryDescription')}: {category.description}</p>
          {/* Additional category details */}
        </div>
      )}
    </div>
  );
};

export default CategoryDetailPage;
