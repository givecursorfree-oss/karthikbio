import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { nav, profile } from '../data/portfolio'
import { heroAppearTransition, roleSlideTransition } from '../lib/motion'

const ROLE_STEP_PX = 20

export function Header() {
  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 405], [1, 0])
  const headerScale = useTransform(scrollY, [0, 405], [1, 0.9])
  const headerPointerEvents = useTransform(scrollY, (y) => (y > 380 ? 'none' : 'auto'))

  // Seamless 6-role vertical carousel (duplicate first item at end)
  const rolesLoop = [...profile.roles, profile.roles[0]]
  const [roleIndex, setRoleIndex] = useState(0)
  const [instantReset, setInstantReset] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => {
        if (prev >= profile.roles.length) {
          return 1
        }
        return prev + 1
      })
    }, 3000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (roleIndex === profile.roles.length) {
      const t = window.setTimeout(() => {
        setInstantReset(true)
        setRoleIndex(0)
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setInstantReset(false))
        })
      }, 1150)
      return () => window.clearTimeout(t)
    }
  }, [roleIndex])

  return (
    <>
      <header className="header-fixed">
        <motion.div
          className="header-inner"
          style={{
            opacity: headerOpacity,
            scale: headerScale,
            pointerEvents: headerPointerEvents,
            transformPerspective: 1200,
          }}
        >
          <Link to="/" className="name-title">
            <motion.div
              className="name-wrap"
              initial={{ opacity: 0.001, scale: 0.9, transformPerspective: 1200 }}
              animate={{ opacity: 1, scale: 1, transformPerspective: 1200 }}
              transition={heroAppearTransition(0.35)}
            >
              <div className="name-front">
                <span className="name-front-text">{profile.name}</span>
              </div>
              <span className="name-ghost" aria-hidden="true">
                {profile.name}
              </span>
            </motion.div>

            <motion.div
              className="roles-viewport"
              initial={{ opacity: 0.001, scale: 0.9, transformPerspective: 1200 }}
              animate={{ opacity: 0.64, scale: 1, transformPerspective: 1200 }}
              transition={heroAppearTransition(0.45)}
            >
              <motion.div
                className="roles-track"
                animate={{ y: -roleIndex * ROLE_STEP_PX }}
                transition={instantReset ? { duration: 0 } : roleSlideTransition}
              >
                {rolesLoop.map((role, idx) => (
                  <p key={`${role}-${idx}`} className="role-item">
                    {role}
                  </p>
                ))}
              </motion.div>
            </motion.div>
          </Link>

          <nav className="nav-buttons" aria-label="Primary">
            {nav.map((item) => {
              const cls =
                item.variant === 'light'
                  ? 'nav-btn nav-btn--contact'
                  : item.label === 'Work'
                    ? 'nav-btn nav-btn--work'
                    : 'nav-btn nav-btn--resume'
              return (
                <a key={item.label} href={item.href} className={cls}>
                  <span className="glow-border" aria-hidden="true">
                    <span className="glow-conic" />
                  </span>
                  <span className="nav-btn-fill">{item.label}</span>
                </a>
              )
            })}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span
              className="mobile-menu-line"
              style={menuOpen ? { transform: 'translateY(3.25px) rotate(45deg)' } : undefined}
            />
            <span
              className="mobile-menu-line"
              style={menuOpen ? { transform: 'translateY(-3.25px) rotate(-45deg)' } : undefined}
            />
          </button>
        </motion.div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={
                  item.variant === 'light'
                    ? 'nav-btn nav-btn--contact'
                    : 'nav-btn nav-btn--resume'
                }
                style={{ width: 140 }}
                onClick={() => setMenuOpen(false)}
              >
                <span className="nav-btn-fill">{item.label}</span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
