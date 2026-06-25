import type { GalleryImage } from '@/lib/server/public-images';

export async function fetchJourneyImages(slug: string): Promise<string[]> {
    const res = await fetch(`/api/images/journey?slug=${encodeURIComponent(slug)}`);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.images) ? data.images : [];
}

export async function fetchGalleryImages(): Promise<GalleryImage[]> {
    const res = await fetch('/api/images/gallery');
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.images) ? data.images : [];
}

export async function fetchProjectImages(slug: string, title?: string): Promise<string[]> {
    const params = new URLSearchParams({ slug });
    if (title) params.set('title', title);
    const res = await fetch(`/api/images/project?${params.toString()}`);
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.images) ? data.images : [];
}
