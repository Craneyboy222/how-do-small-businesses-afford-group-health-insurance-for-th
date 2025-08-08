import React from 'react';
import Head from 'next/head';

const ProfilePage: React.FC = () => {
  return (
    <div className="min-h-screen p-4">
      <Head>
        <title>User Profile</title>
      </Head>
      <h1 className="text-3xl font-bold mb-4">User Profile</h1>
      <form className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
          <input id="name" type="text" className="w-full border rounded p-2" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
          <input id="email" type="email" className="w-full border rounded p-2" />
        </div>
        <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded">Update Profile</button>
      </form>
    </div>
  );
};

export default ProfilePage;