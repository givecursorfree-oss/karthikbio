import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BuyTemplateButton } from '../components/BuyTemplateButton'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { StarsBackground } from '../components/StarsBackground'
import { PeakChart } from '@/components/ui/peak-chart'
import { ImageZoom } from '@/components/ui/zoomable-image'
import { ExternalLinkIcon } from '../components/icons'
import { getNextProject, getProject, impactSection, meta } from '../data/portfolio'
import { contactAppearTransition, heroAppearTransition } from '../lib/motion'

function ProjectImpactChart() {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(340)
  const [period, setPeriod] = useState(impactSection.defaultPeriod)
  const series = impactSection.series[period] ?? impactSection.series.Monthly

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const w = Math.round(el.getBoundingClientRect().width)
      setWidth(Math.min(400, Math.max(220, w || 300)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div ref={ref} className="pd-impact">
      <PeakChart
        width={width}
        accent={impactSection.accent}
        data={series.data}
        labels={series.labels}
        value={series.value}
        valueSuffix={impactSection.valueSuffix}
        decimals={impactSection.decimals}
        title={impactSection.chartTitle}
        caption={impactSection.chartCaption}
        updatedText={impactSection.updatedText}
        trend="up"
        periods={impactSection.periods}
        period={period}
        onPeriodChange={setPeriod}
        formatValue={(v) => `${v.toFixed(impactSection.decimals)}${impactSection.valueSuffix}`}
        font="'General Sans', system-ui, sans-serif"
      />
    </div>
  )
}

export function ProjectDetailPage() {
  const { slug = '' } = useParams()
  const project = getProject(slug)
  const next = getNextProject(slug)

  useEffect(() => {
    window.scrollTo(0, 0)
    if (project) {
      document.title = `${project.title} | ${meta.title.split('|')[0].trim()}`
    }
    return () => {
      document.title = meta.title
    }
  }, [project])

  if (!project) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="apollo-page project-detail-page">
      <StarsBackground />
      <Header />

      <main className="pd-main">
        <motion.div
          className="pd-hero"
          initial={{ opacity: 0.001, scale: 0.9, transformPerspective: 1200 }}
          animate={{ opacity: 1, scale: 1, transformPerspective: 1200 }}
          transition={heroAppearTransition(0.05)}
        >
          <div className="pd-icon-wrap">
            <img src={project.icon} alt="" className="pd-icon" width={190} height={190} />
          </div>
          <h1 className="pd-title">{project.title}</h1>
          <p className="pd-category">{project.badge}</p>
        </motion.div>

        <motion.div
          className="pd-cover"
          initial={{ opacity: 0.001, scale: 0.9, y: 40, transformPerspective: 1200 }}
          animate={{ opacity: 1, scale: 1, y: 0, transformPerspective: 1200 }}
          transition={heroAppearTransition(0.12)}
        >
          <div className="pd-cover-glow" aria-hidden="true" />
          <img
            src={project.cover}
            alt={`${project.title} preview`}
            className="pd-cover-img"
            width={1080}
            height={771}
          />
        </motion.div>

        <div className="pd-grid">
          <motion.section
            className="pd-card pd-overview"
            initial={{ opacity: 0.9, scale: 0.98, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={contactAppearTransition(0)}
          >
            <h2 className="pd-card-title">Overview</h2>
            {project.overview.map((para) => (
              <p key={para.slice(0, 32)} className="pd-overview-text">
                {para}
              </p>
            ))}
          </motion.section>

          <div className="pd-sidebar">
            <motion.section
              className="pd-card pd-stack"
              initial={{ opacity: 0.9, scale: 0.98, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={contactAppearTransition(0.04)}
            >
              <h2 className="pd-card-title">Tech Stack</h2>
              <ul className="pd-stack-list">
                {project.stack.map((tech) => (
                  <li key={tech.name} className="pd-stack-item">
                    <img src={tech.icon} alt="" width={48} height={48} className="pd-stack-icon" />
                    <div>
                      <p className="pd-stack-name">{tech.name}</p>
                      <p className="pd-stack-role">{tech.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.section>

            <motion.section
              className="pd-card pd-created"
              initial={{ opacity: 0.9, scale: 0.98, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={contactAppearTransition(0.06)}
            >
              <h2 className="pd-card-title">Created</h2>
              <p className="pd-year">{project.year}</p>
            </motion.section>

            {project.liveUrl && (
              <motion.a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pd-website-btn"
                initial={{ opacity: 0.9, scale: 0.98, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={contactAppearTransition(0.08)}
              >
                <span>{project.liveLabel}</span>
                <ExternalLinkIcon className="pd-website-icon" />
              </motion.a>
            )}
          </div>
        </div>

        {project.slug === 'phishing-url-detector' && (
          <motion.div
            initial={{ opacity: 0.9, scale: 0.98, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={contactAppearTransition(0)}
          >
            <ProjectImpactChart />
          </motion.div>
        )}

        {project.gallery.length > 0 && (
          <div className="pd-gallery">
            {project.gallery.map((src, i) => (
              <motion.div
                key={src}
                className={`pd-gallery-item${i === 0 ? ' is-wide' : ''}`}
                initial={{ opacity: 0.9, scale: 0.98, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={contactAppearTransition(i * 0.05)}
              >
                <ImageZoom src={src} alt={`${project.title} screenshot ${i + 1}`} loading="lazy" />
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          className="pd-next"
          initial={{ opacity: 0.9, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={contactAppearTransition(0)}
        >
          <p className="pd-next-label">Next Project</p>
          <Link to={next.href} className="pd-next-link">
            <span className="pd-next-name">{next.title}</span>
            <span className="pd-next-arrow" aria-hidden="true">
              -&gt;
            </span>
          </Link>
        </motion.div>
      </main>

      <Footer />
      <BuyTemplateButton />
    </div>
  )
}
