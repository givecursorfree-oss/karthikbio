'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import ClickSpark from '@/components/ClickSpark';
import { supportsDesktopEffects } from '@/lib/device-capabilities';

export const ThemeAwareClickSpark = ({ children }: { children: React.ReactNode }) => {
    const { resolvedTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        setMounted(true);
        const update = () => setEnabled(supportsDesktopEffects());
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

    const sparkColor = mounted ? (resolvedTheme === 'dark' ? '#ffffff' : '#171717') : '#ffffff';

    if (!enabled) {
        return <>{children}</>;
    }

    return (
        <ClickSpark
            sparkColor={sparkColor}
            sparkSize={10}
            sparkRadius={15}
            sparkCount={8}
            duration={400}
        >
            {children}
        </ClickSpark>
    );
};
