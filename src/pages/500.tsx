import React from 'react';
import Link from 'next/link';

const Custom500: React.FC = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">500 - Server-side Error</h1>
      <p className="mt-4">Oops! Something went wrong on our end.</p>
      <Link href="/">
        <a className="mt-6 text-blue-500 hover:underline">Go back home</a>
      </Link>
    </div>
  );
};

export default Custom500;
