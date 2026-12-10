import { motion } from 'framer-motion'
import { hero, profile } from '../data/portfolio'
import { heroAppearTransition } from '../lib/motion'

export function Hero() {
  // Repeat tool icons 4x so the marquee fills 509px seamlessly (1 set = 9 * 54px = 486px)
  const repeatedTools = [...hero.tools, ...hero.tools, ...hero.tools, ...hero.tools]

  return (
    <section id="top" className="hero-section">
      <motion.div
        className="hero-visuals"
        initial={{ opacity: 0.001, scale: 0.9, transformPerspective: 1200 }}
        animate={{ opacity: 1, scale: 1, transformPerspective: 1200 }}
        transition={heroAppearTransition(0.1)}
      >
        <div className="avatar-outer">
          <img
            src={hero.avatar}
            alt={profile.name}
            className="avatar-img"
            width={378}
            height={486}
            decoding="async"
            fetchPriority="high"
          />
        </div>

        <div className="icons-ticker-wrap" aria-label="Tools and technologies">
          <div className="icons-ticker-mask">
            <ul className="icons-ticker-track">
              {repeatedTools.map((src, idx) => (
                <li key={idx} className="tool-icon" aria-hidden={idx >= hero.tools.length}>
                  <img src={src} alt="" width={40} height={40} decoding="async" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="hero-text-wrap"
        initial={{ opacity: 0.001, scale: 0.9, transformPerspective: 1200 }}
        animate={{ opacity: 1, scale: 1, transformPerspective: 1200 }}
        transition={heroAppearTransition(0.1)}
      >
        <h1 className="hero-bio">
          <span className="hero-bio-gradient">
            {hero.bio.greeting}{' '}
            <span className="hero-bio-light">{hero.bio.lead}</span>{' '}
            <span className="hero-bio-strong">{hero.bio.strong}</span>{' '}
            <span className="hero-bio-light">{hero.bio.and}</span>{' '}
            <span className="hero-bio-serif">{hero.bio.serif}</span>
            {hero.bio.end}
          </span>
        </h1>
      </motion.div>

      {hero.openToWork.enabled && (
        <motion.a
          href={hero.openToWork.href ?? '#contact'}
          className="open-to-work"
          initial={{ opacity: 0.001, scale: 0.9, transformPerspective: 1200 }}
          animate={{ opacity: 1, scale: 1, transformPerspective: 1200 }}
          transition={heroAppearTransition(0.1)}
        >
          <span className="glow-border glow-border--always" aria-hidden="true">
            <span className="glow-conic glow-conic--green" />
          </span>
          <span className="open-to-work-content">
            <span className="open-to-work-dot" aria-hidden="true" />
            <span className="open-to-work-label">{hero.openToWork.label}</span>
          </span>
        </motion.a>
      )}
    </section>
  )
}
