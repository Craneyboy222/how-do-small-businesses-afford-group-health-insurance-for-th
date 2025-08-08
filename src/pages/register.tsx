import React from 'react';
import { useForm } from 'react-hook-form';
import Head from 'next/head';

const RegisterPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <Head>
        <title>Register</title>
      </Head>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
          <input id="name" type="text" {...register('name', { required: 'Name is required' })} className="w-full border rounded p-2" />
          {errors.name && <span role="alert" className="text-red-500">{errors.name.message}</span>}
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
          <input id="email" type="email" {...register('email', { required: 'Email is required' })} className="w-full border rounded p-2" />
          {errors.email && <span role="alert" className="text-red-500">{errors.email.message}</span>}
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
          <input id="password" type="password" {...register('password', { required: 'Password is required' })} className="w-full border rounded p-2" />
          {errors.password && <span role="alert" className="text-red-500">{errors.password.message}</span>}
        </div>
        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded">Register</button>
      </form>
    </div>
  );
};

export default RegisterPage;