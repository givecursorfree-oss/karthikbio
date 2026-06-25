'use client';

import { useEffect } from 'react';

const LOCAL_MEDIA_PREFIXES = [
    '/gallery/',
    '/certificate/',
    '/projects/',
    '/project/',
    '/about/',
    '/experience-media/',
    '/lanyard/',
    '/feature/',
];

function isLocalMediaElement(target: EventTarget | null): boolean {
    if (!(target instanceof HTMLElement)) {
        return false;
    }

    if (target.closest('.protected-image, [data-protect-media="true"]')) {
        return true;
    }

    if (target instanceof HTMLImageElement) {
        const src = target.currentSrc || target.src || '';
        if (LOCAL_MEDIA_PREFIXES.some((prefix) => src.includes(prefix))) {
            return true;
        }
        try {
            const url = new URL(src, window.location.origin);
            if (url.pathname.startsWith('/_next/image')) {
                const inner = url.searchParams.get('url');
                if (inner && LOCAL_MEDIA_PREFIXES.some((prefix) => decodeURIComponent(inner).startsWith(prefix))) {
                    return true;
                }
            }
        } catch {
            return false;
        }
    }

    if (target instanceof HTMLCanvasElement && target.classList.contains('protected-image-canvas')) {
        return true;
    }

    return false;
}

/** Discourages drag/save/context-menu on local portfolio media (gallery, certs, projects). */
export function MediaProtection() {
    useEffect(() => {
        const blockMediaAction = (event: Event) => {
            if (!isLocalMediaElement(event.target)) {
                return;
            }
            event.preventDefault();
        };

        const options: AddEventListenerOptions = { capture: true };

        document.addEventListener('contextmenu', blockMediaAction, options);
        document.addEventListener('dragstart', blockMediaAction, options);

        return () => {
            document.removeEventListener('contextmenu', blockMediaAction, options);
            document.removeEventListener('dragstart', blockMediaAction, options);
        };
    }, []);

    return null;
}
