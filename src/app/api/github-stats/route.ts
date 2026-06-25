import { NextResponse } from 'next/server';
import { fetchGitHubStats } from '@/lib/server/github-api';

export async function POST() {
  try {
    const data = await fetchGitHubStats();
    return NextResponse.json({ data });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    console.error('Error fetching GitHub stats:', error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
