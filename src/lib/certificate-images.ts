/** Certificate images under public/certificate/ (display order). */
export const CURATED_CERTIFICATE_PATHS = [
    '/certificate/OCI25GAIOCP-removebg-preview.png',
    '/certificate/ff56e7df-381b-4063-8b25-d7bda6de07af-Gen-AI-FV6tPK90NYnsrLWS.jpeg',
    '/certificate/Screenshot 2026-06-24 222359.png',
    '/certificate/Screenshot 2026-06-24 222318.png',
    '/certificate/Screenshot 2026-06-24 222419.png',
    '/certificate/Screenshot 2026-06-24 222339.png',
] as const;

/** URL-safe path for img/Image src (spaces and special chars). */
export function encodePublicPath(publicPath: string): string {
    const [root, ...segments] = publicPath.split('/');
    return [root, ...segments.map((segment) => encodeURIComponent(segment))].join('/');
}

export const CERTIFICATE_FILENAMES = CURATED_CERTIFICATE_PATHS.map((p) =>
    p.replace(/^\/certificate\//, '')
);
