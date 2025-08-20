
import React from 'react';
import Head from 'next/head';
import { useSelector } from 'react-redux';
import { RootState } from '../store/reducers';
import UserActivityFeed from '../components/UserActivityFeed';

const DashboardPage: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <div className="container mx-auto">
      <Head>
        <title>Dashboard - Enterprise App</title>
      </Head>
      <h1 className="text-3xl font-bold mb-5">Welcome to Your Dashboard</h1>
      <div className="grid grid-cols-1 gap-5">
        <section aria-label="User Activity">
          <h2 className="text-2xl font-semibold mb-3">Your Activity</h2>
          <UserActivityFeed userId={user.id} />
        </section>
      </div>
    </div>
  );
};

export default DashboardPage;
