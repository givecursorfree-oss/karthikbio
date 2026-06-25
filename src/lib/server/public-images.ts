import { createHash } from 'crypto';
import fs from 'fs';
import path from 'path';
import { CURATED_GALLERY_PATHS } from '@/lib/gallery-images';
import { CURATED_CERTIFICATE_PATHS } from '@/lib/certificate-images';

export { CURATED_GALLERY_PATHS, CURATED_CERTIFICATE_PATHS };

export function getGalleryImageId(filename: string): string {
    return createHash('sha256').update(filename).digest('hex').slice(0, 16);
}

export function resolveGalleryImageById(id: string): { filePath: string; filename: string } | null {
    if (!/^[a-f0-9]{16}$/i.test(id)) {
        return null;
    }

    const galleryDir = path.join(process.cwd(), 'public', 'gallery');
    const resolvedGalleryDir = path.resolve(galleryDir);

    for (const image of getAllGalleryImages()) {
        if (getGalleryImageId(image.filename) !== id) {
            continue;
        }

        const filePath = path.join(galleryDir, image.filename);
        const resolvedPath = path.resolve(filePath);
        if (!resolvedPath.startsWith(resolvedGalleryDir)) {
            continue;
        }

        if (fs.existsSync(resolvedPath)) {
            return { filePath: resolvedPath, filename: image.filename };
        }
    }

    return null;
}

export function getSpotlightGalleryImages(): { id: string }[] {
    const galleryDir = path.join(process.cwd(), 'public', 'gallery');
    const curatedFilenames = CURATED_GALLERY_PATHS.map((galleryPath) => path.basename(galleryPath));
    const result: { id: string }[] = [];
    const seenIds = new Set<string>();
    const seenFilenames = new Set<string>();

    for (const filename of curatedFilenames) {
        const filePath = path.join(galleryDir, filename);
        if (!fs.existsSync(filePath)) {
            continue;
        }

        const id = getGalleryImageId(filename);
        if (seenIds.has(id)) {
            continue;
        }

        seenIds.add(id);
        seenFilenames.add(filename);
        result.push({ id });
    }

    for (const image of getAllGalleryImages()) {
        if (seenFilenames.has(image.filename)) {
            continue;
        }

        const id = getGalleryImageId(image.filename);
        if (seenIds.has(id)) {
            continue;
        }

        seenIds.add(id);
        result.push({ id });
    }

    return result;
}

export interface GalleryImage {
    src: string;
    filename: string;
}

export function getJourneyImages(slug: string): string[] {
    const slugRegex = /^[a-zA-Z0-9-_]+$/;
    if (!slug) return [];
    if (!slugRegex.test(slug)) {
        console.warn(`Potential path injection attempt blocked for slug: "${slug}"`);
        return [];
    }

    const publicDir = path.join(process.cwd(), 'public');
    const journeyDir = path.join(publicDir, 'journey');
    const validImages: string[] = [];

    for (let i = 1; i <= 4; i++) {
        const filename = `${slug}${i}.jpg`;
        const filePath = path.join(journeyDir, filename);
        const resolvedPath = path.resolve(filePath);
        if (!resolvedPath.startsWith(path.resolve(journeyDir))) {
            continue;
        }

        try {
            if (fs.existsSync(resolvedPath)) {
                validImages.push(`/journey/${filename}`);
            }
        } catch {
            // Ignore individual file read errors
        }
    }

    return validImages;
}

export function getAllGalleryImages(): GalleryImage[] {
    const galleryDir = path.join(process.cwd(), 'public', 'gallery');
    const resolvedGalleryDir = path.resolve(galleryDir);

    if (!fs.existsSync(galleryDir)) {
        return [];
    }

    const result: GalleryImage[] = [];
    const seenFilenames = new Set<string>();
    const imageExt = /\.(jpg|jpeg|png|webp|gif)$/i;

    for (const galleryPath of CURATED_GALLERY_PATHS) {
        const filename = path.basename(galleryPath);
        const filePath = path.join(galleryDir, filename);
        const resolvedPath = path.resolve(filePath);

        if (!resolvedPath.startsWith(resolvedGalleryDir) || !fs.existsSync(resolvedPath)) {
            continue;
        }

        result.push({ src: galleryPath, filename });
        seenFilenames.add(filename);
    }

    try {
        for (const file of fs.readdirSync(galleryDir)) {
            if (!imageExt.test(file) || seenFilenames.has(file)) {
                continue;
            }

            const filePath = path.join(galleryDir, file);
            const resolvedPath = path.resolve(filePath);
            if (!resolvedPath.startsWith(resolvedGalleryDir)) {
                continue;
            }

            result.push({ src: `/gallery/${file}`, filename: file });
        }
    } catch {
        return result;
    }

    return result;
}

export function getProjectImages(slug: string, title?: string): string[] {
    const publicDir = path.join(process.cwd(), 'public');
    const projectDir = path.join(publicDir, 'project');
    const validImages: string[] = [];

    const sanitizedSlug = slug.replace(/-/g, '');
    const sanitizedTitle = title ? title.toLowerCase().replace(/[^a-z0-9]/g, '') : '';
    const searchBases = sanitizedTitle ? [sanitizedTitle, sanitizedSlug] : [sanitizedSlug];
    const uniqueBases = [...new Set(searchBases)];

    for (const baseName of uniqueBases) {
        if (!baseName) continue;

        for (let i = 1; i <= 10; i++) {
            const extensions = ['png', 'jpg', 'jpeg', 'webp'];

            for (const ext of extensions) {
                const filename = `${baseName}${i}.${ext}`;
                const filePath = path.join(projectDir, filename);

                try {
                    if (fs.existsSync(filePath)) {
                        const imagePath = `/project/${filename}`;
                        if (!validImages.includes(imagePath)) {
                            validImages.push(imagePath);
                        }
                        break;
                    }
                } catch {
                    // Ignore individual file read errors
                }
            }
        }

        if (validImages.length > 0) break;
    }

    return validImages;
}
