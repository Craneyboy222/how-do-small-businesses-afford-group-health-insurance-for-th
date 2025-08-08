import React from 'react';
import Head from 'next/head';

const OrdersPage: React.FC = () => {
  const orders = [
    { id: 1, product: 'Plan A', date: '2023-01-01' },
    { id: 2, product: 'Plan B', date: '2023-02-01' }
  ];

  return (
    <div className="min-h-screen p-4">
      <Head>
        <title>Your Orders</title>
      </Head>
      <h1 className="text-3xl font-bold mb-4">Your Orders</h1>
      <ul className="space-y-4">
        {orders.map(order => (
          <li key={order.id} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{order.product}</h2>
            <p>Order Date: {order.date}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OrdersPage;