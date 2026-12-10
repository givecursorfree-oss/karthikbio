import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { experienceSection } from '../data/portfolio'
import { APPEAR_EASE, accordionTransition } from '../lib/motion'
import { ArrowRightIcon, ChevronIcon } from './icons'
import { BlurText } from './BlurText'

const MotionLink = motion.create(Link)

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: APPEAR_EASE },
  },
}

export function ExperienceSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="experience" className="ff-section" aria-label={experienceSection.title}>
      <div className="ff-section-inner">
        <motion.span
          className="ff-caption"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.5, ease: APPEAR_EASE }}
        >
          {experienceSection.caption}
        </motion.span>

        <BlurText text={experienceSection.title} className="ff-title" delay={0.04} />

        <motion.p
          className="ff-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, delay: 0.18, ease: APPEAR_EASE }}
        >
          {experienceSection.subtitle}
        </motion.p>

        <motion.div
          className="ff-experience-list"
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {experienceSection.items.map((item, idx) => {
            /* With a single role there is nothing to accordion between —
               a lone collapsible card reads as a bug, not a timeline.
               Render it as one static, always-open professional card. */
            const single = experienceSection.items.length === 1
            const open = single || openIndex === idx
            return (
              <motion.div
                key={item.role}
                className={`ff-experience-card${open ? ' is-open' : ''}`}
                variants={cardVariants}
              >
                {single ? (
                  <div className="ff-experience-header is-static">
                    <span className="ff-experience-role">{item.role}</span>
                    <span className="ff-experience-duration">{item.duration}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="ff-experience-header"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? -1 : idx)}
                  >
                    <span className="ff-experience-role">{item.role}</span>
                    <span className="ff-experience-duration">{item.duration}</span>
                    <span className={`ff-experience-toggle${open ? ' is-open' : ''}`} aria-hidden="true">
                      <ChevronIcon />
                    </span>
                  </button>
                )}

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="body"
                      className="ff-experience-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={accordionTransition}
                    >
                      <ul>
                        {item.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>

        <MotionLink
          to="/cv"
          className="ff-primary-btn"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, delay: 0.12, ease: APPEAR_EASE }}
        >
          <span>Download My CV</span>
          <ArrowRightIcon className="ff-primary-btn-icon" />
        </MotionLink>
      </div>
    </section>
  )
}
