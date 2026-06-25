"use client";

import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { usePerformance } from "@/hooks/usePerformance";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";

import { CURATED_CERTIFICATE_PATHS, encodePublicPath } from '@/lib/certificate-images';

const certificates = CURATED_CERTIFICATE_PATHS.map(encodePublicPath);

function repeatCertificates(count: number, offset = 0): string[] {
  if (certificates.length === 0) return [];
  return Array.from({ length: count }, (_, i) => certificates[(i + offset) % certificates.length]);
}

function ScrambleButton({ href }: { href: string }) {
  const [displayText, setDisplayText] = useState("View All Achievements");
  const [isScrambling, setIsScrambling] = useState(false);
  const originalText = "View All Achievements";
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

  const scramble = () => {
    if (isScrambling) return;
    setIsScrambling(true);
    
    let iteration = 0;
    const maxIterations = originalText.length;

    const interval = setInterval(() => {
      setDisplayText((prev) =>
        originalText
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return originalText[index];
            }
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= maxIterations) {
        clearInterval(interval);
        setIsScrambling(false);
      }

      iteration += 1 / 3;
    }, 30);
  };

  return (
    <Link
      href={href}
      onMouseEnter={scramble}
      className="group relative inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-lg hover:shadow-primary/20"
    >
      <span className="relative z-10">{displayText}</span>
      <ArrowRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary-foreground/10 to-primary/0 translate-x-[-100%] group-hover:animate-[move-x_1.5s_infinite]" />
    </Link>
  );
}

type ColumnProps = {
  images: string[];
  y: MotionValue<number>;
  className?: string;
};

const Column = ({ images, y, className }: ColumnProps) => {
  return (
    <motion.div
      className={cn(
        "relative -top-[45%] flex h-full w-1/2 min-w-0 md:w-1/3 md:min-w-[200px] flex-col gap-3 md:gap-[3vw] first:top-[-45%] [&:nth-child(2)]:top-[-95%] [&:nth-child(3)]:top-[-65%] will-change-transform transform-gpu",
        className
      )}
      style={{ y, translateZ: 0 }}
    >
      {images
        .filter((src): src is string => typeof src === "string" && src.trim().length > 0)
        .map((src, i) => (
        <div key={`${src}-${i}`} className="relative w-full overflow-hidden rounded-2xl bg-zinc-100 dark:bg-zinc-900 ring-1 ring-black/5 dark:ring-white/10" style={{ paddingTop: '75%' }}>
          <Image
            src={src}
            alt={`Certificate ${i}`}
            fill
            sizes="(max-width: 1024px) 50vw, 33vw"
            draggable={false}
            data-protect-media="true"
            className="pointer-events-none object-cover"
          />
        </div>
      ))}
    </motion.div>
  );
};

export function CertificateShowcase() {
  const gallery = useRef<HTMLDivElement>(null);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });
  const { isMobile, isLowPowerMode } = usePerformance();

  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ["start end", "end start"],
  });

  const progress = useScrollProgress(scrollYProgress);

  const { height } = dimension;
  const y = useTransform(progress, [0, 1], [0, height * 1.2]);
  const y2 = useTransform(progress, [0, 1], [0, height * 2.0]);
  const y3 = useTransform(progress, [0, 1], [0, height * 0.8]);

  useEffect(() => {
    const resize = () => {
      setDimension({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", resize);
    resize();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section ref={gallery} className="relative w-full bg-background overflow-hidden pb-16 md:pb-32">
      {/* Intro Text Section */}
      <div className="container mx-auto px-4 md:px-12 lg:px-24 relative z-10 max-w-[1750px] mb-20 pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center text-center justify-center gap-8 w-full"
        >
          <div className="space-y-6 w-full">
            <div className="space-y-4">
              <h2 className="text-sm font-bold tracking-[0.2em] text-primary/60 uppercase">
                Certifications & Achievements
              </h2>
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight max-w-none text-foreground">
                Validating <span className="text-shiny">Excellence</span> through Global Standards.
              </h3>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2 sm:px-0">
                A collection of my professional certifications in AI, Web Development, and Cloud Engineering from industry leaders.
              </p>
            </div>
          </div>
          
          <div className="flex justify-center mt-4">
            <ScrambleButton href="/achievements" />
          </div>
        </motion.div>
      </div>

      {/* Parallax gallery — 2 columns on mobile, 3 on desktop */}
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-16 lg:px-24">
        {isLowPowerMode ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-6">
            {certificates.map((src, i) => (
              <div
                key={src}
                className="relative w-full overflow-hidden rounded-xl md:rounded-2xl bg-zinc-100 dark:bg-zinc-900 ring-1 ring-black/5 dark:ring-white/10"
                style={{ paddingTop: "75%" }}
              >
                <Image
                  src={src}
                  alt={`Certificate ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  draggable={false}
                  data-protect-media="true"
                  className="pointer-events-none object-cover"
                />
              </div>
            ))}
          </div>
        ) : (
          <div
            className="relative box-border flex h-[65vh] sm:h-[75vh] md:h-[130vh] gap-2 sm:gap-[2vw] md:gap-[3vw] overflow-hidden rounded-2xl md:rounded-3xl"
          >
            <Column images={repeatCertificates(4, 0)} y={y} />
            <Column images={repeatCertificates(4, 2)} y={y2} />
            <Column
              images={repeatCertificates(4, 1)}
              y={y3}
              className={cn(isMobile && "hidden md:flex")}
            />
          </div>
        )}
      </div>
      
      {/* Background Decorative Elements — desktop only */}
      {!isLowPowerMode && (
        <>
          <div className="absolute top-[20%] left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 pointer-events-none hidden md:block" />
          <div className="absolute bottom-[10%] right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none hidden md:block" />
        </>
      )}
    </section>
  );
}
