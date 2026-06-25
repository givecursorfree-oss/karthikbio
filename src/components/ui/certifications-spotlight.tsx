'use client';

import { Shield, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { portfolioData } from '@/data/portfolio';
import { encodePublicPath } from '@/lib/certificate-images';
import { cn } from '@/lib/utils';

export function CertificationsSpotlight() {
  const certs = portfolioData.achievements.filter((a) => a.category === 'certification');

  return (
    <section id="certifications-spotlight" className="w-full max-w-[1700px] mx-auto px-6 py-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className={cn(
          'relative bg-white dark:bg-[#0A0A0A] border border-black/5 dark:border-white/10',
          'rounded-[3rem] shadow-2xl overflow-hidden p-8 md:p-10 transition-all duration-700'
        )}
      >
        <div className="flex flex-col md:flex-row items-start justify-between w-full gap-8 relative z-10">
          <div className="space-y-6 max-w-4xl w-full">
            <span className="text-sm font-bold tracking-[0.3em] uppercase text-emerald-500 opacity-70">
              Certifications
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[0.9em] text-black dark:text-white">
              Industry{' '}
              <span className="text-emerald-500">Validated.</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {certs.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] overflow-hidden"
                >
                  {cert.image && (
                    <div className="relative aspect-[4/3] w-full bg-zinc-100 dark:bg-zinc-900">
                      <Image
                        src={encodePublicPath(cert.image)}
                        alt={cert.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        unoptimized
                        draggable={false}
                        data-protect-media="true"
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <p className="text-sm font-bold text-foreground">{cert.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{cert.issuer}</p>
                    <p className="text-xs text-muted-foreground/80 mt-2 leading-relaxed">{cert.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-4 md:pt-12 shrink-0">
            <p className="max-w-sm font-semibold text-lg text-black/50 dark:text-white/40 leading-relaxed">
              Professional credentials in cybersecurity, generative AI, and cloud infrastructure.
            </p>
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-emerald-500 hover:gap-3 transition-all"
            >
              View all achievements <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
          <p className="text-[10px] font-black uppercase opacity-20 tracking-widest flex items-center gap-2">
            <Shield className="w-3 h-3" /> {certs.length} active certifications
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default CertificationsSpotlight;
