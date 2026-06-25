import { NextRequest, NextResponse } from 'next/server';
import sharp from 'sharp';
import { resolveGalleryImageById } from '@/lib/server/public-images';

function isAllowedRequest(request: NextRequest, host: string | null): boolean {
    if (!host) {
        return false;
    }

    const secFetchSite = request.headers.get('sec-fetch-site');
    if (secFetchSite === 'same-origin' || secFetchSite === 'same-site') {
        return true;
    }

    const referer = request.headers.get('referer');
    if (!referer) {
        return false;
    }

    try {
        const refererUrl = new URL(referer);
        return refererUrl.host === host;
    } catch {
        return false;
    }
}

async function stripAndEncodeImage(filePath: string): Promise<{ buffer: Buffer; contentType: string }> {
    const pipeline = sharp(filePath).rotate();
    const metadata = await pipeline.metadata();
    const format = metadata.format;

    if (format === 'png') {
        return {
            buffer: await pipeline.png({ compressionLevel: 9 }).toBuffer(),
            contentType: 'image/png',
        };
    }

    if (format === 'webp') {
        return {
            buffer: await pipeline.webp({ quality: 85 }).toBuffer(),
            contentType: 'image/webp',
        };
    }

    return {
        buffer: await pipeline.jpeg({ quality: 85, mozjpeg: true }).toBuffer(),
        contentType: 'image/jpeg',
    };
}

export async function GET(request: NextRequest) {
    const id = request.nextUrl.searchParams.get('id');
    if (!id) {
        return NextResponse.json({ error: 'Missing id' }, { status: 400 });
    }

    const host = request.headers.get('host');
    if (!isAllowedRequest(request, host)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const resolved = resolveGalleryImageById(id);
    if (!resolved) {
        return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    try {
        const { buffer, contentType } = await stripAndEncodeImage(resolved.filePath);

        return new NextResponse(new Uint8Array(buffer), {
            status: 200,
            headers: {
                'Content-Type': contentType,
                'Content-Disposition': 'inline',
                'X-Content-Type-Options': 'nosniff',
                'X-Frame-Options': 'DENY',
                'Referrer-Policy': 'same-origin',
                'Cache-Control': 'no-store, no-cache, must-revalidate, private',
                Pragma: 'no-cache',
            },
        });
    } catch (error) {
        console.error('Protected image processing failed:', error);
        return NextResponse.json({ error: 'Processing failed' }, { status: 500 });
    }
}
