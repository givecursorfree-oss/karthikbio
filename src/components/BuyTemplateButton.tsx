import { motion } from 'framer-motion'
import { buyTemplate } from '../data/portfolio'
import { buyButtonTransition } from '../lib/motion'

export function BuyTemplateButton() {
  if (!buyTemplate.enabled) return null

  return (
    <motion.div
      className="buy-template-fixed"
      initial={{ opacity: 0.001, y: 20, transformPerspective: 1200 }}
      animate={{ opacity: 1, y: 0, transformPerspective: 1200 }}
      transition={buyButtonTransition}
    >
      <a
        href={buyTemplate.href}
        target="_blank"
        rel="noopener noreferrer"
        className="buy-template-btn"
      >
        <span className="buy-template-content">
          <img
            src={buyTemplate.icon}
            alt=""
            className="buy-template-icon"
            width={17}
            height={17}
          />
          <span className="buy-template-label">{buyTemplate.label}</span>
        </span>
      </a>
    </motion.div>
  )
}
