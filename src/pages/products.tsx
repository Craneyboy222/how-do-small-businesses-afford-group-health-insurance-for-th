import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

const ProductsPage: React.FC = () => {
  const products = [
    { id: 1, name: 'Plan A', description: 'Comprehensive health coverage.' },
    { id: 2, name: 'Plan B', description: 'Basic health coverage.' }
  ];

  return (
    <div className="min-h-screen p-4">
      <Head>
        <title>Products</title>
      </Head>
      <h1 className="text-3xl font-bold mb-4">Insurance Products</h1>
      <ul className="space-y-4">
        {products.map(product => (
          <li key={product.id} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p>{product.description}</p>
            <Link href={`/products/${product.id}`}>
              <a className="text-blue-500 hover:underline">View Details</a>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductsPage;