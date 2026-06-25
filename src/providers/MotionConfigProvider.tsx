'use client';

import { MotionConfig, useReducedMotion } from 'framer-motion';

export function MotionConfigProvider({ children }: { children: React.ReactNode }) {
    const reducedMotion = useReducedMotion();

    return (
        <MotionConfig reducedMotion={reducedMotion ? 'always' : 'never'}>
            {children}
        </MotionConfig>
    );
}
