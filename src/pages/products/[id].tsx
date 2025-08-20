
import React from 'react';
import Head from 'next/head';
import { GetServerSideProps } from 'next';
import { fetchProductById } from '../../store/actions';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/reducers';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorComponent from '../../components/ErrorComponent';

interface ProductDetailPageProps {
  id: string;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ id }) => {
  const { product, loading, error } = useSelector((state: RootState) => state.productDetail);

  React.useEffect(() => {
    fetchProductById(id);
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message={error} />;

  return (
    <div className="container mx-auto">
      <Head>
        <title>{product.name} - Product Details</title>
      </Head>
      <h1 className="text-3xl font-bold mb-5">{product.name}</h1>
      <p>{product.description}</p>
      <p>Price: {product.price}</p>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const { id } = context.params;
  // Fetch product data for SSR
  return { props: { id } };
};

export default ProductDetailPage;
