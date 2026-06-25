'use client';

import { ReactLenis } from 'lenis/react';
import { useEffect, useState } from 'react';
import { supportsDesktopEffects } from '@/lib/device-capabilities';
import { LenisGsapSync } from './LenisGsapSync';

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
    const [shouldUseLenis, setShouldUseLenis] = useState(false);

    useEffect(() => {
        const update = () => setShouldUseLenis(supportsDesktopEffects());
        update();
        window.addEventListener('resize', update);

        const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const pointerMq = window.matchMedia('(pointer: coarse)');
        motionMq.addEventListener('change', update);
        pointerMq.addEventListener('change', update);

        return () => {
            window.removeEventListener('resize', update);
            motionMq.removeEventListener('change', update);
            pointerMq.removeEventListener('change', update);
        };
    }, []);

    if (!shouldUseLenis) {
        return <>{children}</>;
    }

    return (
        <ReactLenis
            root
            autoRaf={false}
            options={{
                lerp: 0.075,
                duration: 1.15,
                smoothWheel: true,
                wheelMultiplier: 0.9,
                touchMultiplier: 1.5,
                syncTouch: false,
            }}
        >
            <LenisGsapSync />
            {children}
        </ReactLenis>
    );
}
