import { useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import { GreetingPreloader } from './components/GreetingPreloader'
import { HomePage } from './pages/HomePage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'

function NotFoundPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="text-sm font-semibold tracking-widest text-white/65">404</p>
      <h1 className="text-4xl font-semibold text-white">Page not found</h1>
      <Link to="/" className="p-3 text-base text-white underline underline-offset-4">
        Back to portfolio
      </Link>
    </main>
  )
}

export default function App() {
  const [showIntro, setShowIntro] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  return (
    <>
      <div className="portfolio-routes" inert={showIntro}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      {showIntro && <GreetingPreloader onComplete={() => setShowIntro(false)} />}
    </>
  )
}

