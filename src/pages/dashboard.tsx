import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import axios from 'axios';

const DashboardPage: React.FC = () => {
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('/api/insurance-plans')
      .then(response => {
        setPlans(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError('Failed to load insurance plans.');
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div role="alert" className="text-red-500">{error}</div>;

  return (
    <div className="min-h-screen p-4">
      <Head>
        <title>Dashboard</title>
      </Head>
      <h1 className="text-3xl font-bold mb-4">Available Health Insurance Plans</h1>
      <ul className="space-y-4">
        {plans.map(plan => (
          <li key={plan.id} className="border p-4 rounded">
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p>Type: {plan.type}</p>
            <p>Monthly Cost: ${plan.monthly_cost}</p>
            <p>Coverage: {plan.coverage_details}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DashboardPage;