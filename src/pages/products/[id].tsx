import React from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;

  if (!id) return <div>Loading...</div>;

  const product = { id, name: `Plan ${id}`, description: `Details of plan ${id}.` };

  return (
    <div className="min-h-screen p-4">
      <Head>
        <title>{product.name}</title>
      </Head>
      <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
      <p>{product.description}</p>
    </div>
  );
};

export default ProductDetailPage;