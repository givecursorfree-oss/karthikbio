'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scheduleScrollTriggerRefresh } from '@/lib/scroll-trigger';

import { LoadingScreen } from '@/components/layout';
import { SocialCorner } from '@/components/layout/SocialCorner';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const AboutSection = dynamic(() => import("@/components/sections/AboutSection"), {
    ssr: false,
    loading: () => <div className="h-[600px] w-full animate-pulse bg-zinc-100/5 dark:bg-zinc-800/5" />
});

const ExpertiseSection = dynamic(() => import("@/components/sections/ExpertiseSection"), {
    ssr: false,
    loading: () => <div className="h-[500px] w-full animate-pulse bg-zinc-100/5 dark:bg-zinc-800/5" />
});

const HeroVisual = dynamic(() => import("@/components/sections/HeroVisual").then(mod => mod.HeroVisual), {
    ssr: false
});

const MetricCTAHijack = () => {
    return (
        <>
            <StatsSection showOnly="top" />
            <section className="relative">
                <div className="sticky top-0 z-0 overflow-hidden">
                    <StatsSection showOnly="bottom" />
                </div>
                
                <div className="relative z-20 bg-background dark:bg-black">
                    <div className="absolute top-0 left-0 w-full h-10 shadow-[0_-50px_100px_rgba(0,0,0,0.05)] dark:shadow-[0_-50px_150px_rgba(0,0,0,0.8)] -z-10" />
                    
                    <div className="h-[10vh]" />
                    <LetsWorkSection />
                    <div className="h-20" />
                </div>
            </section>
        </>
    );
};

const StatsSection = dynamic(() => import("@/components/sections/StatsSection"), {
    ssr: false,
    loading: () => <div className="h-[500px] w-full animate-pulse bg-zinc-100/5 dark:bg-zinc-800/5" />
});

const LetsWorkSection = dynamic(() => import("@/components/sections/LetsWorkSection"), {
    ssr: false,
    loading: () => <div className="h-[400px] w-full animate-pulse bg-zinc-100/5 dark:bg-zinc-800/5" />
});

export default function HomePage() {
    const [isLoading, setIsLoading] = useState(true);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const hasLoaded = sessionStorage.getItem('portfolioLoaded');
        if (hasLoaded) {
            setIsLoading(false);
            setIsExiting(true);
        }

        const onResize = () => scheduleScrollTriggerRefresh(350);
        window.addEventListener('load', onResize);
        window.addEventListener('resize', onResize);

        return () => {
            window.removeEventListener('load', onResize);
            window.removeEventListener('resize', onResize);
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    useEffect(() => {
        if (isExiting && !isLoading) {
            const timer = setTimeout(() => scheduleScrollTriggerRefresh(0), 1200);
            return () => clearTimeout(timer);
        }
    }, [isExiting, isLoading]);

    const handleLoadingComplete = () => {
        setIsLoading(false);
        window.scrollTo({ top: 0, behavior: 'instant' });
        sessionStorage.setItem('portfolioLoaded', 'true');
        scheduleScrollTriggerRefresh(150);
    };

    const handleExitStart = () => {
        setIsExiting(true);
    };

    return (
        <>
            {isLoading && <LoadingScreen onComplete={handleLoadingComplete} onExitStart={handleExitStart} />}
            <motion.main
                initial={{ opacity: 0, y: 40 }}
                animate={isExiting ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{
                    duration: 1.4,
                    ease: [0.16, 1, 0.3, 1],
                    opacity: { duration: 0.8 }
                }}
                className="relative overflow-x-clip"
            >
                <HeroVisual isExiting={isExiting || !isLoading} />

                {!isLoading && (
                    <>
                        <ExpertiseSection />
                        <AboutSection />
                        <MetricCTAHijack />
                        <SocialCorner className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 md:bottom-12 md:right-12 z-[30]" />
                    </>
                )}
            </motion.main>
        </>
    );
}
