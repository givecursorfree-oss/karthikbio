/** Gallery page — files under public/gallery/ (add yours here in display order). */
export const CURATED_GALLERY_PATHS = [
    '/gallery/FotoSC4.jpeg',
    '/gallery/00f5da8debe78e3b4a33de4785568688.jpg',
    '/gallery/1600682498phpShX7UY.jpeg',
    '/gallery/Research park.jpeg',
    '/gallery/RUID330df21f2e2a4d9cad76d067c8869ad3.jpg',
    '/gallery/RUIDf7e394f14bc14b34ae919d85412f3a79.jpg',
    '/gallery/RUIDfb987e0c220541e38f74b8ea16b6aa96.jpg',
    '/gallery/Snapchat-1992386966.jpg',
] as const;

function galleryPath(index: number): (typeof CURATED_GALLERY_PATHS)[number] {
    return CURATED_GALLERY_PATHS[index % CURATED_GALLERY_PATHS.length];
}

/** Sticky scroll hero background — first gallery photo */
export const EXPERIENCE_HERO_BACKGROUND = galleryPath(0);

/** Parallax floats — each uses a different gallery photo */
const PARALLAX_LAYOUT = [
    {
        id: 'float-1',
        start: 800,
        end: -1500,
        wrapperClassName: 'col-span-3 col-start-2',
        className:
            'w-full shadow-2xl rounded-2xl border border-white/10 aspect-[4/3] object-cover',
    },
    {
        id: 'float-2',
        start: 1000,
        end: -1500,
        wrapperClassName: 'col-span-3 col-start-10 mb-32',
        className:
            'w-full shadow-2xl rounded-2xl border border-white/10 aspect-square object-cover',
    },
    {
        id: 'float-3',
        start: 900,
        end: -1800,
        wrapperClassName: 'col-span-4 col-start-5 mb-10',
        className:
            'w-full shadow-2xl rounded-2xl border border-white/10 aspect-video object-cover',
    },
    {
        id: 'float-4',
        start: 1200,
        end: -2000,
        wrapperClassName: 'col-span-3 col-start-1 mb-64',
        className:
            'w-full shadow-2xl rounded-2xl border border-white/10 aspect-[3/4] object-cover',
    },
    {
        id: 'float-5',
        start: 1100,
        end: -2000,
        wrapperClassName: 'col-span-4 col-start-8 mb-40',
        className:
            'w-full shadow-2xl rounded-2xl border border-white/10 aspect-video object-cover',
    },
] as const;

export const EXPERIENCE_HERO_PARALLAX = PARALLAX_LAYOUT.map((layout, index) => ({
    ...layout,
    src: galleryPath(index + 1),
    alt: `Experience highlight ${index + 1}`,
}));

export const EXPERIENCE_PRIMARY_IMAGE = EXPERIENCE_HERO_BACKGROUND;
/** Gallery photos used across experience, blog preview, about page, and /gallery */
export const EXPERIENCE_GALLERY_PATHS = CURATED_GALLERY_PATHS;
export const GALLERY_SPOTLIGHT_COUNT = 2;
