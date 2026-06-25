'use client';

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { ChevronDown, ExternalLink, Link2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { portfolioData } from '@/data/portfolio';
import dynamic from 'next/dynamic';
import { Experience } from '@/types';
import { Timeline } from '@/components/ui/timeline';
import { InnovativeExperienceHero } from '@/components/sections/InnovativeExperienceHero';
import { SmoothScrollHero } from '@/components/sections/SmoothScrollHero';
import { usePerformance } from '@/hooks/usePerformance';
import { getJourneyImages } from '@/app/actions/getJourneyImages';

const ExperienceMarquee = dynamic(
    () => import('../../components/sections/ExperienceMarquee'),
    { ssr: true }
);

function JourneySection({ isLowPowerMode }: { isLowPowerMode: boolean }) {
    return (
        <div className="mb-24">
            <div className="mx-auto w-full max-w-5xl px-8 text-center sm:px-12 mb-12">
                <p className="px-4 text-xl font-bold text-foreground sm:px-0 sm:text-2xl lg:text-3xl">
                    &ldquo;A timeline of roles, responsibilities, and professional growth.&rdquo;
                </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: isLowPowerMode ? 0 : 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <ExperienceTimeline />
                    <div className="pb-[clamp(40px,10vh,120px)]" />
                    <div className="mt-6">
                        <InnovativeExperienceHero
                            type="journey"
                            title="Crafting Experiences"
                            highlight="That Matter"
                            description="From internships to leadership roles, each step has been a lesson in collaboration, innovation, and pushing boundaries."
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default function ExperiencePage() {
    const { isLowPowerMode } = usePerformance();

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="bg-background text-foreground relative"
        >
            <SmoothScrollHero />

            <motion.div
                initial={{ opacity: 0, y: isLowPowerMode ? 0 : 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-20"
            >
                <div className="w-screen relative left-1/2 -translate-x-1/2 mb-20 -mt-10 md:-mt-20">
                    <ExperienceMarquee />
                </div>

                <JourneySection isLowPowerMode={isLowPowerMode} />
            </motion.div>
        </motion.div>
    );
}

const slugify = (text: string) => {
    return text
        .split('(')[0]
        .toLowerCase()
        .replace(/[^\w]/g, '');
};

const LinkPreviewCard = ({
    url,
    title,
    id,
    logo,
}: {
    url: string;
    title?: string;
    id: string;
    logo?: string;
}) => {
    const domain = useMemo(() => {
        try {
            return new URL(url).hostname;
        } catch {
            return 'external-link.com';
        }
    }, [url]);

    return (
        <motion.a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            layoutId={`${id}-link-card`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="group relative flex flex-col justify-center p-4 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl h-24 md:h-32 w-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/30"
        >
            <div className="flex items-center gap-4 relative z-10 w-full">
                <div className="flex-1 flex flex-col overflow-hidden">
                    <div className="flex items-center gap-2 mb-1 overflow-hidden">
                        <div className="p-1 rounded bg-primary/10 text-primary shrink-0">
                            <Link2 className="w-2.5 h-2.5" />
                        </div>
                        <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest truncate">
                            {domain}
                        </span>
                    </div>
                    <h4 className="text-xs font-bold text-neutral-900 dark:text-white line-clamp-1 leading-tight mb-0.5">
                        {title || 'Project Resource'}
                    </h4>
                    <p className="text-[9px] text-neutral-500 line-clamp-2 leading-relaxed opacity-80">
                        View documentation and project details on {domain}.
                    </p>
                </div>
                {logo && (
                    <div className="shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 overflow-hidden p-2">
                        <Image
                            src={logo}
                            alt="Logo"
                            width={64}
                            height={64}
                            className="w-full h-full object-contain lowercase"
                            unoptimized
                            loading="lazy"
                        />
                    </div>
                )}
            </div>

            <div className="absolute inset-0 bg-black/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20">
                <div className="w-10 h-10 rounded-full bg-black/80 dark:bg-white/90 flex items-center justify-center backdrop-blur-sm transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <ExternalLink className="w-5 h-5 text-white dark:text-black" />
                </div>
            </div>

            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
        </motion.a>
    );
};

function TimelineGallery({
    images,
    id,
    title,
    externalLink,
    logo,
}: {
    images: string[];
    id: string;
    title?: string;
    externalLink?: string;
    logo?: string;
}) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [failedImages, setFailedImages] = useState<Set<number>>(new Set());
    const [verifiedImages, setVerifiedImages] = useState<string[]>([]);

    const handleImageError = (index: number) => {
        setFailedImages((prev) => new Set(prev).add(index));
    };

    useEffect(() => {
        const checkImages = async () => {
            if (images.length > 0) {
                setVerifiedImages(images);
                return;
            }

            if (!title) {
                setVerifiedImages([]);
                return;
            }

            const baseSlug = slugify(title);

            try {
                const results = await getJourneyImages(baseSlug);
                setVerifiedImages(results);
            } catch (error) {
                console.error('Failed to verify images', error);
                setVerifiedImages([]);
            }
        };

        checkImages();
    }, [images, title]);

    const allImages = verifiedImages.map((src, i) => ({ src, index: i, type: 'image' as const }));
    const validImages = allImages.filter((img) => !failedImages.has(img.index));

    const galleryItems = [
        ...validImages,
        ...(externalLink ? [{ type: 'link' as const, src: externalLink, index: validImages.length }] : []),
    ];

    const visibleItems = isExpanded ? galleryItems.slice(0, 4) : galleryItems.slice(0, 2);

    if (galleryItems.length === 0) return null;

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <AnimatePresence mode="popLayout">
                    {visibleItems.map((item) =>
                        item.type === 'image' ? (
                            <motion.div
                                key={`${id}-gallery-${item.index}`}
                                layoutId={`${id}-gallery-${item.index}`}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                                onClick={() => setSelectedImage(item.src)}
                                className="relative h-24 md:h-32 w-full group rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 bg-neutral-100 dark:bg-neutral-800 cursor-zoom-in"
                            >
                                <Image
                                    src={item.src}
                                    alt={`experience gallery ${item.index}`}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    unoptimized
                                    loading="lazy"
                                    onError={() => handleImageError(item.index)}
                                />
                            </motion.div>
                        ) : (
                            <LinkPreviewCard
                                key={`${id}-link-preview`}
                                url={item.src}
                                title={title}
                                id={id}
                                logo={logo}
                            />
                        )
                    )}
                </AnimatePresence>
            </div>
            {galleryItems.length > 2 && (
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-1.5 text-xs font-bold text-neutral-500 hover:text-primary transition-colors uppercase tracking-widest pl-1"
                >
                    {isExpanded ? (
                        <>
                            Show Less <ChevronDown className="w-3 h-3 rotate-180" />
                        </>
                    ) : (
                        <>
                            +{galleryItems.length - 2} More Attachments <ChevronDown className="w-3 h-3" />
                        </>
                    )}
                </button>
            )}

            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImage(null)}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
                    >
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="relative max-w-4xl w-[90vw] md:w-auto h-fit max-h-[80vh] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={selectedImage}
                                alt="Gallery expanded"
                                className="w-full h-full object-contain"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function ExperienceTimeline() {
    const experiences = portfolioData.experiences;

    const groupedExperiences = useMemo(() => {
        const groups: { [key: string]: Experience[] } = {};

        [...experiences]
            .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
            .forEach((exp) => {
                const year = new Date(exp.startDate).getFullYear().toString();
                if (!groups[year]) groups[year] = [];
                groups[year].push(exp);
            });

        return Object.keys(groups)
            .sort((a, b) => parseInt(b, 10) - parseInt(a, 10))
            .map((year) => ({ title: year, experiences: groups[year] }));
    }, [experiences]);

    const timelineData = groupedExperiences.map((group) => ({
        title: group.title,
        content: (
            <div className="space-y-12">
                {group.experiences.map((exp) => (
                    <div
                        key={exp.id}
                        className="relative pl-8 border-l-2 border-neutral-200 dark:border-neutral-800"
                    >
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-neutral-200 dark:bg-neutral-800 border-2 border-white dark:border-black" />

                        <div className="mb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <div>
                                <h3 className="text-xl font-bold text-neutral-900 dark:text-white leading-tight">
                                    {exp.position}
                                </h3>
                                <p className="text-lg font-medium text-primary">{exp.company}</p>
                            </div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-900 px-2 py-1 rounded w-fit">
                                {formatDate(exp.startDate)} -{' '}
                                {exp.endDate ? formatDate(exp.endDate) : 'Present'}
                            </span>
                        </div>

                        <p className="text-neutral-600 dark:text-neutral-300 mb-6 leading-relaxed text-sm md:text-base">
                            {exp.description}
                        </p>

                        {exp.responsibilities && (
                            <ul className="mb-8 space-y-3">
                                {exp.responsibilities.slice(0, 3).map((resp, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-2.5 text-xs md:text-sm text-neutral-500 dark:text-neutral-400"
                                    >
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary/40 mt-1.5 shrink-0" />
                                        <span>{resp}</span>
                                    </li>
                                ))}
                            </ul>
                        )}

                        <div className="flex flex-wrap gap-2 mb-8">
                            {exp.skills.map((skill, i) => (
                                <span
                                    key={i}
                                    className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>

                        <TimelineGallery
                            images={exp.galleryImages || []}
                            id={exp.id}
                            title={exp.position}
                            externalLink={exp.externalLink}
                            logo={exp.logo}
                        />
                    </div>
                ))}
            </div>
        ),
    }));

    return (
        <div className="w-full">
            <Timeline data={timelineData} />
        </div>
    );
}
