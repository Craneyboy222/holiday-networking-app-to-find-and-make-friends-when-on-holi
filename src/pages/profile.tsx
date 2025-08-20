
import React from 'react';
import Head from 'next/head';
import { useSelector } from 'react-redux';
import { RootState } from '../store/reducers';
import UserProfileDetails from '../components/UserProfileDetails';
import UserReviews from '../components/UserReviews';
import PrivacySettings from '../components/PrivacySettings';

const ProfilePage: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <div className="container mx-auto">
      <Head>
        <title>Profile - Enterprise App</title>
      </Head>
      <h1 className="text-3xl font-bold mb-5">Your Profile</h1>
      <UserProfileDetails user={user} />
      <UserReviews userId={user.id} />
      <PrivacySettings userId={user.id} />
    </div>
  );
};

export default ProfilePage;
