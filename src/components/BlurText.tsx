import { motion, useInView } from 'framer-motion'
import { useMemo, useRef } from 'react'
import { LETTER_EASE } from '../lib/motion'

interface BlurTextProps {
  text: string
  className?: string
  as?: 'h2' | 'h3' | 'p' | 'span'
  /** Stagger between letters in seconds */
  stagger?: number
  /** Delay before the first letter */
  delay?: number
}

/**
 * Fastfolio-style letter reveal via Framer Motion:
 * opacity .001 + blur(10px) + y:10 → identity, staggered per glyph.
 */
export function BlurText({
  text,
  className,
  as: Tag = 'h2',
  stagger = 0.022,
  delay = 0,
}: BlurTextProps) {
  const ref = useRef<HTMLElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.55, margin: '0px 0px -8% 0px' })

  const tokens = useMemo(() => {
    return text.split(/(\s+)/).flatMap((chunk) => {
      if (/^\s+$/.test(chunk)) return [chunk]
      return chunk.split('')
    })
  }, [text])

  let letterIndex = 0

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      {tokens.map((token, i) => {
        if (/^\s+$/.test(token)) {
          return <span key={`sp-${i}`}>{token}</span>
        }
        const thisDelay = delay + letterIndex * stagger
        letterIndex += 1
        return (
          <motion.span
            key={`${token}-${i}`}
            aria-hidden="true"
            style={{ display: 'inline-block', willChange: 'transform, opacity, filter' }}
            initial={{ opacity: 0.001, y: 10, filter: 'blur(10px)' }}
            animate={
              inView
                ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                : { opacity: 0.001, y: 10, filter: 'blur(10px)' }
            }
            transition={{ duration: 0.55, delay: thisDelay, ease: LETTER_EASE }}
          >
            {token}
          </motion.span>
        )
      })}
    </Tag>
  )
}
