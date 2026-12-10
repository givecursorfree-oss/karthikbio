import { footer } from '../data/portfolio'
import { DoubleChevronUpIcon, GitHubIcon, LinkedInIcon, MailIcon } from './icons'

function SocialIcon({ kind }: { kind: (typeof footer.socials)[number]['kind'] }) {
  if (kind === 'mail') return <MailIcon className="social-icon social-icon--mail" />
  if (kind === 'github') return <GitHubIcon className="social-icon social-icon--github" />
  return <LinkedInIcon className="social-icon social-icon--linkedin" />
}

export function Footer() {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer-left">
        <div className="footer-socials">
          {footer.socials.map((s) => (
            <a
              key={s.kind}
              href={s.href}
              target={s.kind === 'mail' ? undefined : '_blank'}
              rel={s.kind === 'mail' ? undefined : 'noopener noreferrer'}
              aria-label={s.label}
              className="social-link"
            >
              <SocialIcon kind={s.kind} />
              <span className="social-glow" aria-hidden="true" />
            </a>
          ))}
        </div>

        <p className="footer-copyright">{footer.copyright}</p>
      </div>

      <a href="#top" onClick={scrollToTop} className="scroll-top-btn">
        <span className="scroll-top-outer-glow" aria-hidden="true" />
        <span className="glow-border" aria-hidden="true">
          <span className="glow-conic" />
        </span>
        <span className="scroll-top-content">
          <span className="scroll-top-label">{footer.scrollToTop}</span>
          <DoubleChevronUpIcon className="scroll-top-icon" />
        </span>
      </a>
    </footer>
  )
}
