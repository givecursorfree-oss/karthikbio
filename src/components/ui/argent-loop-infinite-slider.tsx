import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { ArrowRight, Github } from "lucide-react";
import Link from "next/link";
import { portfolioData } from "@/data/portfolio";

interface ProjectData {
  title: string;
  image: string;
  category: string;
  year: string;
  description: string;
  slug: string;
}

const PROJECT_DATA: ProjectData[] = [...portfolioData.projects]
  .sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime())
  .map((p) => ({
    title: p.title,
    image: p.image || p.galleryImages?.[0] || '/projects/handsense-placeholder.png',
    category: p.category ?? 'Project',
    year: p.customTimeline || new Date(p.startDate).getFullYear().toString(),
    description: p.description,
    slug: p.slug,
  }));

const CENTER_WIDTH = 400;
const BAR_HEIGHT = 260;

export function ArgentLoopInfiniteSlider() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useScrollProgress(scrollYProgress, {
    stiffness: 60,
    damping: 30,
    mass: 1,
  });

  const projectArea = 0.85;
  const projectStep = projectArea / PROJECT_DATA.length; 
  const transWindow = 0.05; 

  const scrollMap = [0];
  const yMap = ["0vh"];
  const internalYMap = ["0px"];

  PROJECT_DATA.forEach((_, i) => {
    if (i === 0) return;
    const boundary = i * projectStep;
    scrollMap.push(boundary - transWindow / 2, boundary + transWindow / 2);
    yMap.push(`-${(i-1)*100}vh`, `-${i*100}vh`);
    internalYMap.push(`-${(i-1)*BAR_HEIGHT}px`, `-${i*BAR_HEIGHT}px`);
  });

  scrollMap.push(projectArea, 1);
  yMap.push(`-${(PROJECT_DATA.length-1)*100}vh`, `-${(PROJECT_DATA.length-1)*100}vh`);
  internalYMap.push(`-${(PROJECT_DATA.length-1)*BAR_HEIGHT}px`, `-${(PROJECT_DATA.length-1)*BAR_HEIGHT}px`);

  const currentY = useTransform(smoothProgress, scrollMap, yMap);
  const contentInternalY = useTransform(smoothProgress, scrollMap, internalYMap);

  const bgOpacity = useTransform(smoothProgress, [0, 0.05, projectArea, 1], [0, 1, 1, 0]);
  const mainUIOpacity = useTransform(smoothProgress, [0, 0.05, projectArea, 1], [0, 1, 1, 0]);
  const buttonOpacity = useTransform(smoothProgress, [projectArea, projectArea + 0.05], [0, 1]);
  const finalContainerY = useTransform(smoothProgress, [projectArea, projectArea + 0.05], ["0px", "-250px"]);
  const imageY = useTransform(smoothProgress, [0, 1], ["-12%", "12%"]);

  return (
    <div ref={containerRef} className="relative h-[500vh]">
      <style>{`
        .argent-slider-wrapper {
            position: sticky;
            top: 0;
            width: 100%;
            height: 100vh;
            overflow: hidden;
            background: hsl(var(--background));
            z-index: 20;
        }
        .project-list {
            position: absolute;
            width: 100%;
            height: 100%;
            will-change: transform;
        }
        .project {
            position: absolute;
            width: 100%;
            height: 100%;
            overflow: hidden;
        }
        .project img {
            width: 100%;
            height: 124%;
            object-fit: cover;
            filter: brightness(0.3) blur(10px);
            transform: scale(1.05);
            will-change: transform;
        }
        .mist-overlay {
            position: absolute;
            inset: 0;
            background: radial-gradient(circle at center, transparent 20%, hsl(var(--background) / 0.8) 100%);
            z-index: 5;
            pointer-events: none;
        }
        .minimap-bar-outer {
            width: min(92vw, 1180px);
            height: ${BAR_HEIGHT}px;
            background: #fafafa !important;
            border: 1px solid rgba(0, 0, 0, 0.06);
            box-shadow:
              0 1px 0 rgba(255,255,255,0.8) inset,
              0 40px 100px -40px rgba(0,0,0,0.35);
            overflow: hidden;
        }
        .minimap-content-viewport {
            position: relative;
            width: 100%;
            height: 100%;
            display: grid;
            grid-template-columns: 1fr ${CENTER_WIDTH}px 1fr;
            align-items: stretch;
        }
        .minimap-side-panel {
            position: relative;
            overflow: hidden;
            z-index: 20;
            pointer-events: none;
        }
        .minimap-side-track {
            position: absolute;
            inset: 0;
            width: 100%;
        }
        .minimap-side-item {
            position: absolute;
            width: 100%;
            height: ${BAR_HEIGHT}px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 1.75rem 1.5rem;
            gap: 0.75rem;
        }
        .minimap-side-item--left {
            align-items: flex-start;
            text-align: left;
            padding-right: 1rem;
        }
        .minimap-side-item--right {
            align-items: flex-end;
            text-align: right;
            padding-left: 1rem;
        }
        .minimap-index {
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.28em;
            color: #737373;
            font-variant-numeric: tabular-nums;
        }
        .minimap-category {
            font-size: 10px;
            font-weight: 600;
            letter-spacing: 0.22em;
            text-transform: uppercase;
            color: #525252;
        }
        .minimap-description {
            font-size: 11px;
            line-height: 1.55;
            color: #404040;
            font-weight: 450;
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
            max-width: 100%;
        }
        .minimap-title {
            font-size: clamp(0.95rem, 1.6vw, 1.35rem);
            font-weight: 700;
            letter-spacing: 0.06em;
            line-height: 1.25;
            color: #0a0a0a;
            text-transform: uppercase;
            max-width: 100%;
        }
        .minimap-year {
            font-size: 10px;
            font-weight: 600;
            letter-spacing: 0.18em;
            color: #525252;
            font-variant-numeric: tabular-nums;
        }
        .minimap-view-link {
            pointer-events: auto;
            font-size: 10px;
            font-weight: 700;
            letter-spacing: 0.2em;
            text-transform: uppercase;
            color: #171717;
            border-bottom: 1px solid rgba(0,0,0,0.25);
            padding-bottom: 2px;
            transition: color 0.25s ease, border-color 0.25s ease;
        }
        .minimap-view-link:hover {
            color: #000;
            border-color: #000;
        }
        .minimap-img-preview {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            z-index: 10;
            border-left: 1px solid rgba(0,0,0,0.06);
            border-right: 1px solid rgba(0,0,0,0.06);
            background: #f0f0f0;
        }
        .minimap-img-item {
            position: absolute;
            width: 100%;
            height: ${BAR_HEIGHT}px;
            padding: 0.65rem;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        .minimap-img-item img {
            width: 100%;
            height: 100%;
            object-fit: contain;
            padding: 0.5rem;
            display: block;
            will-change: transform;
        }
        
        .custom-btn {
            background: #c1e44a;
            color: black;
            border-radius: 9999px;
            padding: 1.25rem 3rem;
            font-weight: 800;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            display: flex;
            align-items: center;
            gap: 0.6rem;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .custom-btn-arrow,
        .custom-btn-github {
            background: #c1e44a;
            color: black;
            width: 58px;
            height: 58px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .dark .custom-btn-github:hover {
            background: white !important;
            color: black !important;
        }
        .dark .custom-btn-github:hover svg {
            color: black !important;
        }

        .dark .group-projects:hover .custom-btn,
        .dark .group-projects:hover .custom-btn-arrow {
            background: white !important;
            color: black !important;
        }

        .dark .group-projects:hover .custom-btn-arrow svg {
            color: black !important;
        }

        .slide-overlay {
            position: absolute;
            bottom: 3rem;
            left: 5%;
            z-index: 110;
            display: flex;
            align-items: center;
            gap: 1.5rem;
        }
        .slide-line {
            width: 140px;
            height: 1px;
            position: relative;
        }
        .slide-progress {
            position: absolute;
            top: 0;
            left: 0;
            height: 100%;
            will-change: width;
        }

        @media (max-width: 900px) {
            .minimap-bar-outer {
                width: 94vw;
                height: 300px;
            }
            .minimap-content-viewport {
                grid-template-columns: 1fr 240px 1fr;
            }
            .minimap-side-item {
                height: 300px;
                padding: 1.25rem 0.75rem;
            }
            .minimap-img-item {
                height: 300px;
            }
            .minimap-title {
                font-size: 0.8rem;
            }
            .minimap-description {
                -webkit-line-clamp: 2;
                font-size: 10px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .project img,
            .minimap-img-item img {
                will-change: auto;
            }
        }
      `}</style>
      
      <div className="argent-slider-wrapper">
        <motion.div style={{ opacity: bgOpacity }}>
          <div className="mist-overlay" />
          <motion.div className="project-list" style={{ y: currentY }}>
            {PROJECT_DATA.map((data, i) => (
              <div key={i} className="project" style={{ top: `${i * 100}vh` }}>
                <motion.img src={data.image} alt={data.title} style={{ y: imageY }} />
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="absolute inset-0 z-[100] flex items-center justify-center pointer-events-none">
          <motion.div 
            style={{ y: finalContainerY, willChange: "transform" }}
            className="flex flex-col items-center"
          >
            <motion.div style={{ opacity: mainUIOpacity }} className="minimap-bar-outer">
              <div className="minimap-content-viewport">
                {/* Left column — index, category, description */}
                <div className="minimap-side-panel">
                  <motion.div style={{ y: contentInternalY }} className="minimap-side-track">
                    {PROJECT_DATA.map((data, i) => {
                      const num = (i + 1).toString().padStart(2, "0");
                      return (
                        <div key={i} className="minimap-side-item minimap-side-item--left" style={{ top: `${i * BAR_HEIGHT}px` }}>
                          <span className="minimap-index">{num}</span>
                          <span className="minimap-category">{data.category}</span>
                          <p className="minimap-description">{data.description}</p>
                        </div>
                      );
                    })}
                  </motion.div>
                </div>

                {/* Center column — featured image only */}
                <div className="minimap-img-preview">
                  <motion.div style={{ y: contentInternalY }} className="w-full h-full relative">
                    {PROJECT_DATA.map((data, i) => (
                      <div key={i} className="minimap-img-item" style={{ top: `${i * BAR_HEIGHT}px` }}>
                        <img src={data.image} alt={data.title} />
                      </div>
                    ))}
                  </motion.div>
                </div>

                {/* Right column — title, year, CTA */}
                <div className="minimap-side-panel">
                  <motion.div style={{ y: contentInternalY }} className="minimap-side-track">
                    {PROJECT_DATA.map((data, i) => (
                      <div key={i} className="minimap-side-item minimap-side-item--right" style={{ top: `${i * BAR_HEIGHT}px` }}>
                        <h4 className="minimap-title">{data.title}</h4>
                        <span className="minimap-year">{data.year}</span>
                        <Link href={`/projects/${data.slug}`} className="minimap-view-link">
                          View More
                        </Link>
                      </div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.div>

            <div className="h-[200px] w-full flex items-center justify-center pt-10">
              <motion.div 
                style={{ 
                  opacity: buttonOpacity,
                  pointerEvents: useTransform(smoothProgress, (v) => v > projectArea ? "auto" : "none")
                }}
              >
                <div className="flex items-center gap-4 pointer-events-auto">
                  <a 
                    href="https://github.com/devzeromax" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="custom-btn-github hover:scale-110 active:scale-95 transition-transform shadow-xl"
                    title="GitHub Profile"
                  >
                    <Github className="w-6 h-6" />
                  </a>
                  
                  <div className="group-projects flex items-center gap-2">
                    <Link href="/projects" className="custom-btn group-hover:scale-105 active:scale-95 group-hover:shadow-[0_0_30px_rgba(193,228,74,0.3)]">
                      View More
                    </Link>
                    <Link href="/projects" className="custom-btn-arrow group-hover:scale-110 active:scale-95 group-hover:rotate-45 transition-transform shadow-xl">
                      <ArrowRight className="w-6 h-6" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div 
          style={{ opacity: useTransform(smoothProgress, [0, 0.05, projectArea, projectArea + 0.05], [0, 1, 1, 0]) }}
          className="slide-overlay"
        >
           <span className="text-foreground/40 font-mono text-[10px] tracking-[0.5em] uppercase">Page</span>
           <div className="slide-line bg-foreground/10">
              <motion.div 
                className="slide-progress bg-foreground" 
                style={{ width: useTransform(smoothProgress, [0, projectArea], ["0%", "100%"]) }} 
              />
           </div>
           <motion.span className="text-foreground font-mono text-[11px] tabular-nums font-bold">
              {useTransform(smoothProgress, (v) => {
               const idx = Math.min(Math.floor(v / projectStep), PROJECT_DATA.length - 1);
               return `${idx + 1} / ${PROJECT_DATA.length}`;
             })}
           </motion.span>
        </motion.div>
      </div>
    </div>
  );
}
