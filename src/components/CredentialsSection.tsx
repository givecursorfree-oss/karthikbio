import { useRef, type CSSProperties } from 'react'
import { credentialsSection } from '../data/portfolio'
import { WorksWheel, type WorksWheelItem } from './ui/works-wheel'

const certificatePath = `${import.meta.env.BASE_URL}certificates/`
const certificateRatios = {
  oracle: 552 / 276,
  ibm: 2533 / 1006,
  microsoft: 802 / 600,
  google: 2533 / 1185,
  cisco: 2524 / 795,
}

const items: WorksWheelItem[] = credentialsSection.items.map(({ id, issuer }) => ({
  title: id === 'microsoft' ? 'upGrad & Microsoft' : issuer,
  aspectRatio: certificateRatios[id],
  image: `${certificatePath}${id}.${id === 'microsoft' ? 'jpg' : 'png'}`,
}))
items.push({
  title: 'Cisco Ethical Hacker',
  aspectRatio: 2533 / 1012,
  image: `${certificatePath}cisco-ethical-hacker.png`,
})
export function CredentialsSection() {
  const scrollTrack = useRef<HTMLDivElement>(null)
  return (
    <div
      id="credentials"
      ref={scrollTrack}
      className="certificate-wheel-shell h-[100svh] min-h-[24rem] w-full"
      style={{ '--certificate-scroll-steps': items.length - 1 } as CSSProperties}
    >
      <WorksWheel
        scrollTrack={scrollTrack}
        items={items}
        label={credentialsSection.title}
        className="certificate-wheel"
      />
    </div>
  )
}

