import { useLayoutEffect, useRef, useState } from 'react'

const introUrl = `${import.meta.env.BASE_URL}greeting-loader.html`
const fallbackDuration = 10000

export function GreetingPreloader({ onComplete }: { onComplete: () => void }) {
  const overlay = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)

  const [ready, setReady] = useState(false)

  useLayoutEffect(() => {
    const receiveCompletion = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow) return
      if (event.data === 'portfolio:framer-intro-ready') setReady(true)
      if (event.data === 'portfolio:framer-intro-complete') onComplete()
      if (event.data?.type === 'portfolio:framer-intro-opacity' &&
          Number.isFinite(event.data.opacity) && overlay.current) {
        overlay.current.style.opacity = String(Math.min(1, Math.max(0, event.data.opacity)))
      }
    }
    const skipWithEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onComplete()
    }
    const timeout = window.setTimeout(onComplete, fallbackDuration)
    window.addEventListener('message', receiveCompletion)
    window.addEventListener('keydown', skipWithEscape)
    // Start the frame after registering its readiness and completion listener.
    const introFrame = frame.current
    if (introFrame && !introFrame.hasAttribute('src')) introFrame.src = introUrl

    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('message', receiveCompletion)
      window.removeEventListener('keydown', skipWithEscape)
    }
  }, [onComplete])

  return (
    <div ref={overlay} className="greeting-preloader" data-ready={ready}>
      <span className="sr-only" role="status">Opening Karthik’s portfolio</span>
      <iframe
        ref={frame}
        title="Greeting animation"
        aria-hidden="true"
        tabIndex={-1}
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
      />
    </div>
  )
}

