
import React from 'react';
import Head from 'next/head';
import { GetServerSideProps } from 'next';
import { useSelector, useDispatch } from 'react-redux';
import { fetchNearbyUsers, fetchEvents } from '../store/actions';
import { RootState } from '../store/reducers';
import UserCard from '../components/UserCard';
import EventCard from '../components/EventCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorComponent from '../components/ErrorComponent';

const HomePage: React.FC = () => {
  const dispatch = useDispatch();
  const { users, events, loading, error } = useSelector((state: RootState) => state.home);

  React.useEffect(() => {
    dispatch(fetchNearbyUsers());
    dispatch(fetchEvents());
  }, [dispatch]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorComponent message={error} />;

  return (
    <div className="container mx-auto">
      <Head>
        <title>Home - Enterprise App</title>
      </Head>
      <h1 className="text-3xl font-bold mb-5">Discover Nearby Friends and Events</h1>
      <section aria-label="Nearby Users">
        <h2 className="text-2xl font-semibold mb-3">Nearby Users</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {users.map(user => <UserCard key={user.id} user={user} />)}
        </div>
      </section>
      <section aria-label="Upcoming Events" className="mt-8">
        <h2 className="text-2xl font-semibold mb-3">Upcoming Events</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {events.map(event => <EventCard key={event.id} event={event} />)}
        </div>
      </section>
    </div>
  );
};

export const getServerSideProps: GetServerSideProps = async () => {
  // Fetch data for SSR if needed
  return { props: {} };
};

export default HomePage;
