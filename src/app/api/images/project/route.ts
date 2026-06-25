import { NextRequest, NextResponse } from 'next/server';
import { getProjectImages } from '@/lib/server/public-images';

export async function GET(request: NextRequest) {
    const slug = request.nextUrl.searchParams.get('slug') ?? '';
    const title = request.nextUrl.searchParams.get('title') ?? undefined;
    const images = getProjectImages(slug, title);
    return NextResponse.json({ images });
}
