import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { previewImages } from '../data/portfolio'

export function ImagesTicker() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start center'],
  })

  const opacity = useTransform(scrollYProgress, [0, 1], [0.6, 1])
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1])
  const rotateX = useTransform(scrollYProgress, [0, 1], [-10, 0])

  // Repeat sets so the WAAPI marquee always fills the viewport
  const repeated = [
    ...previewImages,
    ...previewImages,
    ...previewImages,
    ...previewImages,
  ]

  return (
    <motion.div
      ref={ref}
      className="images-ticker-outer"
      style={{
        opacity,
        scale,
        rotateX,
        transformPerspective: 1200,
      }}
      aria-label="Project previews"
    >
      <div className="images-ticker-mask">
        <ul className="images-ticker-track">
          {repeated.map((src, idx) => (
            <li key={idx} className="preview-card" aria-hidden={idx >= previewImages.length}>
              <img src={src} alt="" width={528} height={380} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}
