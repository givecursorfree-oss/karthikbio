import { NextRequest, NextResponse } from 'next/server';
import { getAllGalleryImages, getSpotlightGalleryImages } from '@/lib/server/public-images';

export async function GET(request: NextRequest) {
    const spotlight = request.nextUrl.searchParams.get('spotlight') === 'true';

    if (spotlight) {
        return NextResponse.json({ images: getSpotlightGalleryImages() });
    }

    const images = getAllGalleryImages();
    return NextResponse.json({ images });
}
