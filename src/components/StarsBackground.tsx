import { useEffect, useRef } from 'react'
import { METEOR_ROTATE, METEOR_TRAVEL, meteors } from '../data/meteors'

export function StarsBackground() {
  const meteorRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const anims: Animation[] = []
    meteors.forEach((m, i) => {
      const el = meteorRefs.current[i]
      if (!el) return

      const holdOffset = m.hold / m.period
      const endOffset = Math.min(0.999, (m.hold + m.duration) / m.period)
      const startTf = `translate3d(0px, 0px, 0px) rotate(${METEOR_ROTATE}deg) scale(1)`
      const endTf = `translate3d(${METEOR_TRAVEL.x}px, ${METEOR_TRAVEL.y}px, 0px) rotate(${METEOR_ROTATE}deg) scale(${m.scaleEnd})`

      const anim = el.animate(
        [
          { offset: 0, transform: startTf, opacity: 0.3, easing: 'linear' },
          {
            offset: holdOffset,
            transform: startTf,
            opacity: 0.3,
            easing: 'cubic-bezier(0.5, 1, 0.89, 1)',
          },
          { offset: endOffset, transform: endTf, opacity: 0, easing: 'linear' },
          { offset: 1, transform: endTf, opacity: 0 },
        ],
        {
          duration: m.period,
          iterations: Infinity,
          delay: -m.phase,
        },
      )
      anims.push(anim)
    })

    return () => {
      anims.forEach((a) => a.cancel())
    }
  }, [])

  return (
    <div className="stars-bg" aria-hidden="true">
      <div className="stars-bg-dots" />
      {meteors.map((m, i) => (
        <div
          key={i}
          ref={(el) => {
            meteorRefs.current[i] = el
          }}
          className="meteor-wrap"
          style={{
            left: `${m.left}px`,
            top: `${m.top}px`,
            width: `${m.width}px`,
            opacity: 0.3,
            transform: `rotate(${METEOR_ROTATE}deg)`,
          }}
        >
          <div className="meteor-tail">
            <div className="meteor-head" />
          </div>
        </div>
      ))}
    </div>
  )
}
