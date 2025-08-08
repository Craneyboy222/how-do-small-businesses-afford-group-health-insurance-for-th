import React from 'react';
import Link from 'next/link';
import Head from 'next/head';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <Head>
        <title>Welcome to Our Health Insurance Portal</title>
        <meta name="description" content="Enterprise health insurance management system." />
      </Head>
      <main className="px-4 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Our Health Insurance Portal</h1>
        <p className="text-lg mb-6">Manage your health insurance plans efficiently.</p>
        <Link href="/login">
          <a className="text-blue-500 hover:underline">Login</a>
        </Link>
      </main>
    </div>
  );
};

export default HomePage;