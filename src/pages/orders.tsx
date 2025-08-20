
import React from 'react';
import Head from 'next/head';
import { useSelector } from 'react-redux';
import { RootState } from '../store/reducers';
import OrderHistory from '../components/OrderHistory';

const OrdersPage: React.FC = () => {
  const { orders } = useSelector((state: RootState) => state.orders);

  return (
    <div className="container mx-auto">
      <Head>
        <title>Orders - Enterprise App</title>
      </Head>
      <h1 className="text-3xl font-bold mb-5">Your Orders</h1>
      <OrderHistory orders={orders} />
    </div>
  );
};

export default OrdersPage;
