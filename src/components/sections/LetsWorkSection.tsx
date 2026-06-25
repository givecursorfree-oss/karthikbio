'use client';

import type React from 'react';
import { useState, useRef } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { portfolioData } from '@/data/portfolio';

function SuccessState({
    showSuccess,
    isButtonHovered,
    setIsButtonHovered,
    handleEmail,
}: {
    showSuccess: boolean;
    isButtonHovered: boolean;
    setIsButtonHovered: (v: boolean) => void;
    handleEmail: () => void;
}) {
    return (
        <div
            className={cn(
                'absolute inset-0 z-10 flex flex-col items-center justify-center gap-8 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
                showSuccess ? 'opacity-100 pointer-events-auto translate-y-0 scale-100' : 'opacity-0 pointer-events-none translate-y-5 scale-95'
            )}
        >
            <div className="flex flex-col items-center gap-2">
                <span className="text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground">Perfect</span>
                <h3 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl">Let&apos;s talk</h3>
            </div>
            <button
                onClick={handleEmail}
                onMouseEnter={() => setIsButtonHovered(true)}
                onMouseLeave={() => setIsButtonHovered(false)}
                className={cn(
                    'group relative flex items-center gap-4 transition-all duration-500 cursor-pointer',
                    showSuccess ? 'opacity-100' : 'opacity-0 translate-y-4',
                    isButtonHovered && showSuccess ? 'scale-105' : 'scale-100'
                )}
            >
                <div className={cn('h-px w-8 bg-border transition-all duration-500 sm:w-12 origin-right', isButtonHovered ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-50')} />
                <div
                    className={cn(
                        'relative flex items-center gap-3 overflow-hidden rounded-full border px-6 py-3 transition-all duration-500 sm:px-8 sm:py-4',
                        isButtonHovered ? 'border-foreground bg-foreground shadow-lg' : 'border-border bg-transparent'
                    )}
                >
                    <Mail className={cn('size-4 sm:size-5', isButtonHovered ? 'text-background' : 'text-foreground')} strokeWidth={1.5} />
                    <span className={cn('text-sm font-medium tracking-wide sm:text-base', isButtonHovered ? 'text-background' : 'text-foreground')}>
                        Mail me
                    </span>
                    <ArrowUpRight className={cn('size-4 sm:size-5', isButtonHovered ? 'text-background translate-x-[3px] -translate-y-[3px]' : 'text-foreground')} strokeWidth={1.5} />
                </div>
                <div className={cn('h-px w-8 bg-border transition-all duration-500 sm:w-12 origin-left', isButtonHovered ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-50')} />
            </button>
        </div>
    );
}

function InitialState({
    isClicked,
    isHovered,
    setShowSuccess,
    setIsClicked,
    setIsHovered,
}: {
    isClicked: boolean;
    isHovered: boolean;
    setShowSuccess: (v: boolean) => void;
    setIsClicked: (v: boolean) => void;
    setIsHovered: (v: boolean) => void;
}) {
    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsClicked(true);
        setTimeout(() => setShowSuccess(true), 800);
    };

    return (
        <>
            <div
                className="group relative cursor-pointer"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={handleClick}
            >
                <div className="flex flex-col items-center gap-6">
                    <h2
                        className={cn(
                            'relative text-center text-5xl font-light tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl transition-all duration-700',
                            isClicked ? 'opacity-0 -translate-y-10 scale-95' : 'opacity-100 translate-y-0 scale-100'
                        )}
                    >
                        <span className={cn('block transition-transform duration-700', isHovered && !isClicked ? '-translate-y-[8%]' : 'translate-y-0')}>
                            Let&apos;s work
                        </span>
                        <span className={cn('block transition-transform duration-700 delay-75', isHovered && !isClicked ? '-translate-y-[8%]' : 'translate-y-0')}>
                            <span className="text-muted-foreground/60">together</span>
                        </span>
                    </h2>
                    <div className="relative mt-4 flex size-16 items-center justify-center sm:size-20">
                        <div
                            className={cn(
                                'pointer-events-none absolute inset-0 rounded-full border transition-all ease-out',
                                isClicked ? 'border-foreground scale-[3] opacity-0 duration-700' :
                                    isHovered ? 'border-foreground bg-foreground scale-110 duration-500' :
                                        'border-border scale-100 duration-500'
                            )}
                        />
                        <ArrowUpRight
                            className={cn(
                                'size-6 sm:size-7 transition-all ease-[cubic-bezier(0.16,1,0.3,1)]',
                                isClicked ? 'translate-x-[100px] -translate-y-[100px] scale-50 opacity-0 duration-700' :
                                    isHovered ? 'translate-x-[2px] -translate-y-[2px] text-background duration-500' :
                                        'text-foreground duration-500'
                            )}
                        />
                    </div>
                </div>
            </div>
            <div
                className={cn(
                    'mt-8 flex flex-col items-center gap-4 text-center transition-all duration-500',
                    isClicked ? 'opacity-0 translate-y-5 pointer-events-none' : 'opacity-100 translate-y-0'
                )}
            >
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                    Open to internships, collaborations, and projects in AI, cybersecurity, and full-stack development.
                </p>
                <span className="text-xs tracking-widest uppercase text-muted-foreground/60">{portfolioData.personal.email}</span>
            </div>
        </>
    );
}

export default function LetsWorkSection() {
    const [isHovered, setIsHovered] = useState(false);
    const [isClicked, setIsClicked] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [isButtonHovered, setIsButtonHovered] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    const handleEmail = () => {
        window.location.href = `mailto:${portfolioData.personal.email}`;
    };

    return (
        <section ref={sectionRef} id="contact-cta" className="flex min-h-[80vh] items-center justify-center px-6 py-24 bg-background">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-center gap-12"
            >
                <AnimatePresence>
                    <SuccessState
                        showSuccess={showSuccess}
                        isButtonHovered={isButtonHovered}
                        setIsButtonHovered={setIsButtonHovered}
                        handleEmail={handleEmail}
                    />
                </AnimatePresence>
                <InitialState
                    isClicked={isClicked}
                    isHovered={isHovered}
                    setShowSuccess={setShowSuccess}
                    setIsClicked={setIsClicked}
                    setIsHovered={setIsHovered}
                />
            </motion.div>
        </section>
    );
}
