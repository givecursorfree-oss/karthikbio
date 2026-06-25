import { NextRequest, NextResponse } from 'next/server';
import { getJourneyImages } from '@/lib/server/public-images';

export async function GET(request: NextRequest) {
    const slug = request.nextUrl.searchParams.get('slug') ?? '';
    const images = getJourneyImages(slug);
    return NextResponse.json({ images });
}
