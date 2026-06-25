import { NextResponse } from 'next/server';
import { fetchGitHubLanguages } from '@/lib/server/github-api';

export async function POST() {
  try {
    const languages = await fetchGitHubLanguages();
    return NextResponse.json({ data: languages });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal Server Error';
    console.error('Error fetching GitHub languages:', error);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
