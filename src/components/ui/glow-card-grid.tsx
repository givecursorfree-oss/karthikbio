import type { CSSProperties, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

export function GlowCardGrid({ children }: { children: ReactNode }) {
  return <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
}

// Adapted from Chánh Đại's Glow Card Grid (MIT) for issuer icons and credential details.
export function GlowCard({
  name,
  track,
  detail,
  color,
  icon,
  onSelect,
}: {
  name: string
  track: string
  detail: string
  color: string
  icon: ReactNode
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className="credential-glow-card"
      style={{ '--credential-color': color } as CSSProperties}
      onClick={onSelect}
    >
      <span className="credential-glow-icon" aria-hidden="true">{icon}</span>
      <span className="credential-glow-name">{name}</span>
      <span className="credential-glow-track">{track}</span>
      <span className="credential-glow-detail">{detail}</span>
      <span className="credential-glow-action" aria-hidden="true">
        View details
        <ArrowUpRight size={16} />
      </span>
    </button>
  )
}

