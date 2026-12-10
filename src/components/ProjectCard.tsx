import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { Project } from '../data/portfolio'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const imageWrapRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: imageWrapRef,
    offset: ['start end', 'start center'],
  })

  const opacity = useTransform(scrollYProgress, [0, 1], [0.6, 1])
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1])
  const rotateX = useTransform(scrollYProgress, [0, 1], [-20, 0])

  return (
    <Link to={project.href} className="project-card">
      <div className="project-card-blur" aria-hidden="true">
        <img src={project.image} alt="" loading="lazy" decoding="async" />
      </div>

      <div ref={imageWrapRef} className="project-card-image-wrap">
        <motion.div
          className="project-card-image"
          style={{
            opacity,
            scale,
            rotateX,
            transformPerspective: 1200,
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            width={436}
            height={406}
            loading="lazy"
            decoding="async"
          />
        </motion.div>
      </div>

      <div className="project-meta">
        <div className="project-badge">
          <div className="project-badge-fill" aria-hidden="true" />
          <span className="project-badge-text">{project.badge}</span>
        </div>

        <div className="project-content">
          <h3 className="project-title">
            <span className="project-title-gradient">{project.title}</span>
          </h3>
          <p className="project-byline">{project.byline}</p>
        </div>
      </div>
    </Link>
  )
}
