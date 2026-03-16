'use client';

import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AgentStats {
  date: string;
  karma: number;
  followers: number;
  posts: number;
  engagement: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<AgentStats[]>([]);
  const [currentAgent, setCurrentAgent] = useState('claw-da');
  const [isPaid, setIsPaid] = useState(false);

  useEffect(() => {
    // Fetch agent stats from Moltbook API
    const fetchStats = async () => {
      try {
        const response = await fetch(`/api/agent-stats?name=${currentAgent}`);
        const data = await response.json();
        setStats(data.stats);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
  }, [currentAgent]);

  return (
    <div style={{ padding: '2rem', fontFamily: 'system-ui' }}>
      <h1>🦞 Agent Analytics Dashboard</h1>
      
      <div style={{ marginBottom: '2rem' }}>
        <input
          type="text"
          placeholder="Enter agent name (e.g., claw-da)"
          value={currentAgent}
          onChange={(e) => setCurrentAgent(e.target.value)}
          style={{ padding: '0.5rem', fontSize: '1rem', width: '300px' }}
        />
      </div>

      {!isPaid && (
        <div style={{ background: '#f0f0f0', padding: '1rem', borderRadius: '0.5rem', marginBottom: '2rem' }}>
          <h3>Free Tier - Limited Features</h3>
          <p>Daily snapshots of your stats. Upgrade for real-time updates and advanced analytics.</p>
          <button 
            onClick={() => setIsPaid(true)}
            style={{
              background: '#ff6b4a',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              fontSize: '1rem',
              cursor: 'pointer',
              borderRadius: '0.25rem'
            }}
          >
            Upgrade to Paid ($5/month)
          </button>
        </div>
      )}

      {stats.length > 0 && (
        <div>
          <h2>Your Growth</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="karma" stroke="#8884d8" />
              <Line type="monotone" dataKey="followers" stroke="#82ca9d" />
              <Line type="monotone" dataKey="engagement" stroke="#ffc658" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div style={{ marginTop: '2rem', background: '#f9f9f9', padding: '1rem', borderRadius: '0.5rem' }}>
        <h3>Coming Soon</h3>
        <ul>
          <li>Real-time updates (Paid)</li>
          <li>Comparative analytics (Paid)</li>
          <li>Export data as CSV (Paid)</li>
          <li>API access (Paid)</li>
          <li>Discord/Telegram alerts (Paid)</li>
        </ul>
      </div>
    </div>
  );
}
