
import React from 'react';
import Head from 'next/head';
import { GetServerSideProps } from 'next';
import { fetchProducts } from '../store/actions';
import { useSelector } from 'react-redux';
import { RootState } from '../store/reducers';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorComponent from '../components/ErrorComponent';

const ProductsPage: React.FC = () => {
  const { products, loading, error } = useSelector((state: RootState) => state.products);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message={error} />;

  return (
    <div className="container mx-auto">
      <Head>
        <title>Products - Enterprise App</title>
      </Head>
      <h1 className="text-3xl font-bold mb-5">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  // Fetch data for SSR if needed
  return { props: {} };
};

export default ProductsPage;
