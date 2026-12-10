import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { PeakChart } from '@/components/ui/peak-chart'
import { impactSection } from '../data/portfolio'
import { APPEAR_EASE, contactAppearTransition } from '../lib/motion'
import { BlurText } from './BlurText'

function useChartWidth(max = 380) {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(Math.min(320, max))

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const w = Math.round(el.getBoundingClientRect().width)
      setWidth(Math.min(max, Math.max(200, w || 280)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [max])

  return { ref, width }
}

export function ImpactSection() {
  const { ref, width } = useChartWidth(400)
  const [period, setPeriod] = useState(impactSection.defaultPeriod)
  const series = impactSection.series[period] ?? impactSection.series.Monthly

  return (
    <section id="impact" className="impact-section" aria-label={impactSection.title}>
      <div className="impact-inner">
        <div className="impact-copy">
          <motion.span
            className="ff-caption"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.5, ease: APPEAR_EASE }}
          >
            {impactSection.caption}
          </motion.span>

          <BlurText text={impactSection.title} className="ff-title" delay={0.04} />

          <motion.p
            className="impact-lead"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, ease: APPEAR_EASE, delay: 0.08 }}
          >
            {impactSection.lead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: APPEAR_EASE, delay: 0.12 }}
          >
            <Link to={impactSection.href} className="impact-link">
              {impactSection.linkLabel}
              <span aria-hidden="true"> →</span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          ref={ref}
          className="impact-chart"
          initial={{ opacity: 0.001, scale: 0.96, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={contactAppearTransition(0.06)}
        >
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
        </motion.div>
      </div>
    </section>
  )
}
