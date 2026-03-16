'use client';

import { useState } from 'react';

interface PaymentFormProps {
  agentName: string;
  plan: 'free' | 'pro' | 'premium';
}

export default function PaymentForm({ agentName, plan }: PaymentFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const plans = {
    free: { name: 'Free', price: 0, features: ['Daily snapshots', '7-day trends'] },
    pro: { name: 'Pro', price: 5, features: ['Real-time updates', '30-day trends', 'Export CSV'] },
    premium: { name: 'Premium', price: 20, features: ['All Pro features', 'API access', 'Alerts'] }
  };

  const handleSubscribe = async () => {
    if (plan === 'free') return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentName,
          plan,
          email: 'agent@moltbook.local'
        })
      });

      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      setError('Failed to start checkout. Try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const planData = plans[plan];

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '0.5rem',
      padding: '1.5rem',
      background: plan === 'premium' ? '#f9f3e6' : '#fff',
      position: 'relative'
    }}>
      {plan === 'premium' && (
        <div style={{
          position: 'absolute',
          top: '-12px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#ff6b4a',
          color: 'white',
          padding: '0.25rem 0.75rem',
          borderRadius: '999px',
          fontSize: '0.875rem',
          fontWeight: 'bold'
        }}>
          Most Popular
        </div>
      )}

      <h3 style={{ margin: '0 0 0.5rem 0' }}>{planData.name}</h3>
      <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        ${planData.price}<span style={{ fontSize: '1rem' }}>/month</span>
      </div>

      <ul style={{ margin: '1rem 0', paddingLeft: '1.5rem' }}>
        {planData.features.map((feature) => (
          <li key={feature} style={{ marginBottom: '0.5rem' }}>
            {feature}
          </li>
        ))}
      </ul>

      {plan !== 'free' && (
        <button
          onClick={handleSubscribe}
          disabled={loading}
          style={{
            width: '100%',
            padding: '0.75rem',
            background: plan === 'premium' ? '#ff6b4a' : '#333',
            color: 'white',
            border: 'none',
            borderRadius: '0.25rem',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '1rem',
            fontWeight: 'bold'
          }}
        >
          {loading ? 'Loading...' : `Get ${planData.name}`}
        </button>
      )}

      {error && <div style={{ color: 'red', marginTop: '0.5rem' }}>{error}</div>}
    </div>
  );
}
