'use client'

import { useRef, type RefObject } from "react"
import { motion, useScroll, useTransform } from 'framer-motion'
import { cn } from "@/lib/utils";
import Image from "next/image";

type FeatureSection = {
    id: number;
    title: string;
    subtitle: string;
    description: string;
    imageUrl: string;
    reverse: boolean;
    skills: string[];
};

const SKILL_HOVER_COLORS = [
    'hover:bg-emerald-500/20 hover:border-emerald-500/50 hover:text-emerald-400',
    'hover:bg-blue-500/20 hover:border-blue-500/50 hover:text-blue-400',
    'hover:bg-violet-500/20 hover:border-violet-500/50 hover:text-violet-400',
    'hover:bg-rose-500/20 hover:border-rose-500/50 hover:text-rose-400',
    'hover:bg-amber-500/20 hover:border-amber-500/50 hover:text-amber-400',
];

function FeatureSectionRow({
    section,
    sectionRef,
}: {
    section: FeatureSection;
    sectionRef: RefObject<HTMLDivElement | null>;
}) {
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start 85%", "end 15%"],
    });

    const opacityContent = useTransform(scrollYProgress, [0.05, 0.3, 0.7, 0.95], [0, 1, 1, 0]);
    const translateContent = useTransform(scrollYProgress, [0, 1], [80, -80]);
    const imageYOffset = useTransform(scrollYProgress, [0, 1], [-40, 40]);
    const scale = useTransform(scrollYProgress, [0.05, 0.3, 0.7, 0.95], [0.9, 1, 1, 0.9]);

    return (
        <div
            ref={sectionRef}
            className={cn(
                "relative min-h-screen flex items-center justify-center py-40 px-6 md:px-12 lg:px-24",
                "overflow-hidden"
            )}
        >
            <div className={cn(
                "w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-2 gap-20 md:gap-40 items-center",
                section.reverse ? "lg:flex-row-reverse" : ""
            )}>
                <motion.div
                    style={{
                        opacity: opacityContent,
                        y: translateContent,
                        willChange: "transform, opacity"
                    }}
                    className={cn(
                        "flex flex-col space-y-10 z-20",
                        section.reverse ? "lg:order-2" : "lg:order-1"
                    )}
                >
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-px bg-primary/40" />
                            <span className="text-xs md:text-sm font-mono font-bold tracking-[0.4em] text-primary uppercase">
                                {section.subtitle}
                            </span>
                        </div>
                        <h2 className={cn(
                            "text-4xl md:text-5xl lg:text-7xl font-medium tracking-tight leading-tight text-zinc-900 dark:text-white uppercase",
                            "break-words max-w-full"
                        )}>
                            {section.id === 1 ? "Intelligence Systems" : section.title}
                        </h2>
                    </div>

                    <p className="text-lg md:text-xl text-zinc-500 dark:text-white/60 max-w-xl font-normal leading-relaxed">
                        {section.description}
                    </p>

                    <div className="flex flex-wrap gap-3 md:gap-4">
                        {section.skills.map((skill, i) => (
                            <span
                                key={skill}
                                className={cn(
                                    "text-[11px] md:text-xs font-bold uppercase tracking-widest text-zinc-400 border border-zinc-200 dark:border-zinc-800 px-5 py-2.5 rounded-full transition-all duration-300 cursor-default bg-transparent",
                                    SKILL_HOVER_COLORS[i % SKILL_HOVER_COLORS.length]
                                )}
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    style={{
                        opacity: opacityContent,
                        scale,
                        y: imageYOffset,
                        willChange: "transform, opacity"
                    }}
                    className={cn(
                        "relative aspect-square w-full max-w-[600px] mx-auto z-10",
                        section.reverse ? "lg:order-1" : "lg:order-2"
                    )}
                >
                    <div
                        className="relative w-full h-full group overflow-hidden bg-transparent"
                        style={{
                            maskImage: 'radial-gradient(circle at center, black 30%, transparent 100%)',
                            WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 100%)'
                        }}
                    >
                        <Image
                            src={section.imageUrl}
                            alt={section.title}
                            fill
                            priority={true}
                            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                            sizes="(max-width: 1024px) 100vw, 600px"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none opacity-60" />
                        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black pointer-events-none opacity-40" />
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export const ParallaxScrollFeatureSection = () => {
    const sections: FeatureSection[] = [
        {
            id: 1,
            title: "Intelligence Systems",
            subtitle: "AI & DATA SCIENCE",
            description: "Specializing in architecting autonomous systems and intelligence-driven platforms. From fine-tuning LLMs and engineering RAG architectures to developing deep learning models for Computer Vision and NLP.",
            imageUrl: '/feature/feature1.jpg',
            reverse: false,
            skills: ["LLM Fine-tuning", "RAG Systems", "Deep Learning", "Computer Vision", "MLOps", "Data Analytics"]
        },
        {
            id: 2,
            title: "Scalable Systems",
            subtitle: "SOFTWARE DEVELOPMENT",
            description: "Building the foundation for resilient digital ecosystems. I engineer full-stack solutions with a focus on system architecture, modular design, and high-performance backends using Go, Next.js, and Python.",
            imageUrl: '/feature/feature2.jpg',
            reverse: true,
            skills: ["System Architecture", "Full-Stack Dev", "Docker & K8s", "API Design", "DevOps", "Software Design"]
        },
        {
            id: 3,
            title: "Strategic Innovation",
            subtitle: "SOFT SKILLS & LEADERSHIP",
            description: "Translating complex technical requirements into impactful business solutions through systemic thinking, strategic leadership, and clear communication within cross-functional teams.",
            imageUrl: '/feature/feature3.jpg',
            reverse: false,
            skills: ["Systemic Thinking", "Leadership", "Problem Solving", "Teamwork", "Communication", "Research"]
        }
    ];

    const sectionRef1 = useRef<HTMLDivElement>(null);
    const sectionRef2 = useRef<HTMLDivElement>(null);
    const sectionRef3 = useRef<HTMLDivElement>(null);
    const sectionRefs = [sectionRef1, sectionRef2, sectionRef3];

    return (
        <div className="relative z-20 bg-background dark:bg-black transition-colors duration-500 overflow-visible isolate">
            <div className="flex flex-col">
                {sections.map((section, index) => (
                    <FeatureSectionRow
                        key={section.id}
                        section={section}
                        sectionRef={sectionRefs[index]}
                    />
                ))}
            </div>
        </div>
    );
};
