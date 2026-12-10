import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import AIOrbFace from './smoothui/ai-orb-face'
import { SlideToConfirm } from './SlideToConfirm'
import { contact } from '../data/portfolio'
import { contactAppearTransition } from '../lib/motion'

import { DownloadIcon } from './icons'

const MotionLink = motion.create(Link)

const MAIL_HREF = `mailto:${contact.email}?subject=${encodeURIComponent(
  'Project inquiry',
)}&body=${encodeURIComponent('Hi Karthik,\n\nI came across your portfolio and wanted to reach out.\n\n')}`

/** Track width follows the shell; Bencho clamps 220..380. */
function useTrackWidth(min = 220, max = 360) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(Math.min(max, 320))

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const next = Math.round(el.getBoundingClientRect().width)
      setWidth(Math.min(max, Math.max(min, next || min)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [min, max])

  return { ref, width }
}

export function GetInTouch() {
  const mailRef = useRef<HTMLAnchorElement>(null)
  const { ref: slideShell, width: slideWidth } = useTrackWidth(220, 360)

  const sendMail = () => {
    /* Open the mail client from a real <a> click. location.href during
       pointerup is flaky on iOS/Android and some desktop browsers; a
       live anchor click stays inside the user-gesture chain. */
    const node = mailRef.current
    if (node) {
      node.click()
      return
    }
    window.location.assign(MAIL_HREF)
  }

  return (
    <section id="contact" className="contact-section" aria-label="Contact">
      <div className="contact-copy">
        <motion.div
          className="contact-title-wrap"
          initial={{ opacity: 0.9, scale: 0.98, y: 50, transformPerspective: 1200 }}
          whileInView={{ opacity: 1, scale: 1, y: 0, transformPerspective: 1200 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={contactAppearTransition(0)}
        >
          <span className="contact-title-ghost" aria-hidden="true">
            {contact.title}
          </span>
          <h2 className="contact-title-front">{contact.title}</h2>
        </motion.div>

        <div className="contact-buttons">
          <motion.div
            ref={slideShell}
            className="contact-slide"
            data-stroke="on"
            initial={{ opacity: 0.9, scale: 0.98, y: 50, transformPerspective: 1200 }}
            whileInView={{ opacity: 1, scale: 1, y: 0, transformPerspective: 1200 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={contactAppearTransition(0.04)}
          >
            <SlideToConfirm
              label="Slide to send mail"
              doneLabel="Opening mail"
              width={slideWidth}
              onConfirm={sendMail}
            />
            <a ref={mailRef} href={MAIL_HREF} className="contact-slide-hint">
              {contact.email}
            </a>
          </motion.div>

          <MotionLink
            to="/resume"
            className="contact-btn contact-btn--resume"
            initial={{ opacity: 0.9, scale: 0.98, y: 50, transformPerspective: 1200 }}
            whileInView={{ opacity: 1, scale: 1, y: 0, transformPerspective: 1200 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={contactAppearTransition(0.08)}
          >
            <span className="glow-border" aria-hidden="true">
              <span className="glow-conic glow-conic--contact" />
            </span>
            <span className="contact-btn-fill" aria-hidden="true" />
            <DownloadIcon className="contact-btn-icon" />
            <span className="contact-btn-label">Download Resume</span>
          </MotionLink>
        </div>
      </div>

      <motion.div
        className="contact-orb"
        initial={{ opacity: 0.001, scale: 0.9, transformPerspective: 1200 }}
        whileInView={{ opacity: 1, scale: 1, transformPerspective: 1200 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={contactAppearTransition(0.1)}
      >
        <AIOrbFace aria-label="AI companion" size={240} state="idle" gaze />
      </motion.div>
    </section>
  )
}
