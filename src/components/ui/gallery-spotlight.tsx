'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ProtectedImage } from '@/components/ui/protected-image';
import { GALLERY_SPOTLIGHT_COUNT } from '@/lib/gallery-images';

interface SpotlightImage {
  id: string;
}

export function GallerySpotlight() {
  const [images, setImages] = useState<SpotlightImage[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function loadGallery() {
      try {
        const response = await fetch('/api/images/gallery?spotlight=true');
        if (!response.ok) {
          return;
        }

        const data = (await response.json()) as { images?: SpotlightImage[] };
        if (!cancelled && Array.isArray(data.images)) {
          setImages(data.images.slice(0, GALLERY_SPOTLIGHT_COUNT));
        }
      } catch {
        // Ignore fetch errors; section renders empty grid
      }
    }

    void loadGallery();

    return () => {
      cancelled = true;
    };
  }, []);

  if (images.length === 0) {
    return null;
  }

  return (
    <section id="gallery-spotlight" className="w-full max-w-[1700px] mx-auto px-6 py-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className={cn(
          'relative bg-white dark:bg-[#0A0A0A] border border-black/5 dark:border-white/10',
          'rounded-[3rem] shadow-2xl overflow-hidden p-8 md:p-10 transition-all duration-700'
        )}
      >
        <div className="mb-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[0.9em] text-black dark:text-white">
            Gallery
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index * 0.08, 0.2), duration: 0.5 }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03]"
            >
              <ProtectedImage imageId={image.id} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default GallerySpotlight;
