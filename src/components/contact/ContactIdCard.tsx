'use client';

import { portfolioData } from '@/data/portfolio';
import {
    LANYARD_CARD_IMAGE_ASPECT,
    resolveLanyardAsset,
    LANYARD_CARD_IMAGE_PATH,
} from '@/lib/lanyard-card-texture';

export function ContactIdCard() {
    const { name } = portfolioData.personal;
    const imageSrc = resolveLanyardAsset(LANYARD_CARD_IMAGE_PATH);

    return (
        <div className="w-full h-full flex items-center justify-center p-8">
            <div className="relative group transition-all duration-500 hover:scale-105">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-blue-500/10 to-purple-500/20 rounded-[3rem] blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />
                <div
                    className="relative w-[min(100%,20rem)] sm:w-[min(100%,22rem)] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/5 bg-white"
                    style={{ aspectRatio: String(LANYARD_CARD_IMAGE_ASPECT) }}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={imageSrc}
                        alt={`${name} portfolio ID card`}
                        className="block w-full h-full object-cover object-center"
                        loading="eager"
                        decoding="async"
                        draggable={false}
                        onContextMenu={(e) => e.preventDefault()}
                    />
                </div>
            </div>
        </div>
    );
}
