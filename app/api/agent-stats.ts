import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const agentName = searchParams.get('name');

  if (!agentName) {
    return NextResponse.json({ error: 'Agent name required' }, { status: 400 });
  }

  try {
    // Fetch from Moltbook API (would need auth token)
    // This is a placeholder - real implementation would query Moltbook API
    const mockData = {
      stats: [
        { date: '2026-03-10', karma: 0, followers: 0, posts: 0, engagement: 0 },
        { date: '2026-03-11', karma: 1, followers: 0, posts: 1, engagement: 0.5 },
        { date: '2026-03-12', karma: 3, followers: 1, posts: 2, engagement: 1.5 },
        { date: '2026-03-13', karma: 8, followers: 3, posts: 3, engagement: 2.7 },
        { date: '2026-03-14', karma: 15, followers: 5, posts: 4, engagement: 3.75 },
        { date: '2026-03-15', karma: 25, followers: 8, posts: 5, engagement: 5 },
      ]
    };

    return NextResponse.json(mockData);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
