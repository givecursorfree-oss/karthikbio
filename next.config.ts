import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
    reactStrictMode: true,
    transpilePackages: ['three'],
    async headers() {
        const mediaHeaders = [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'X-Frame-Options', value: 'DENY' },
            { key: 'Referrer-Policy', value: 'same-origin' },
            { key: 'Content-Disposition', value: 'inline' },
            { key: 'Cache-Control', value: 'private, no-transform' },
        ];

        return [
            { source: '/gallery/:path*', headers: mediaHeaders },
            { source: '/certificate/:path*', headers: mediaHeaders },
            { source: '/projects/:path*', headers: mediaHeaders },
            { source: '/about/:path*', headers: mediaHeaders },
            { source: '/experience-media/:path*', headers: mediaHeaders },
            { source: '/lanyard/:path*', headers: mediaHeaders },
        ];
    },
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: 'cdn.jsdelivr.net' },
            { protocol: 'https', hostname: 'cdn.simpleicons.org' },
            { protocol: 'https', hostname: 'upload.wikimedia.org' },
            { protocol: 'https', hostname: 'img.icons8.com' },
            { protocol: 'https', hostname: 'images.unsplash.com' },
            { protocol: 'https', hostname: 'assets.aceternity.com' },
            { protocol: 'https', hostname: 'nmap.org' },
            { protocol: 'https', hostname: 'illustrations.popsy.co' },
        ],
        formats: ['image/avif', 'image/webp'],
    },
};

export default withNextIntl(nextConfig);
