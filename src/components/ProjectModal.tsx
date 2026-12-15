import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '../data/portfolio'

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'

export default function ProjectModal({ project, close }: { project: Project | null, close: () => void }) {
  const modalRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return
    // Remember what opened the dialog so focus can go back there on close.
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { close(); return }
      if (event.key !== 'Tab' || !modalRef.current) return
      // Keep Tab / Shift+Tab cycling inside the dialog.
      const items = Array.from(modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (!items.length) return
      const first = items[0], last = items[items.length - 1]
      const active = document.activeElement
      if (event.shiftKey && (active === first || !modalRef.current.contains(active))) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && (active === last || !modalRef.current.contains(active))) { event.preventDefault(); first.focus() }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      opener?.focus({ preventScroll: true })
    }
  }, [project, close])

  return <AnimatePresence>{project && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={close}>
    <motion.div ref={modalRef} className="modal" role="dialog" aria-modal="true" aria-labelledby="project-title" initial={{ opacity: 0, y: 40, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} onMouseDown={e => e.stopPropagation()}>
      <button ref={closeRef} className="icon-button modal-close" onClick={close} aria-label="Close project details"><X /></button>
      <span className="eyebrow">{project.url ? 'Live product' : 'Selected project'}</span>
      <h2 id="project-title">{project.title}</h2>
      {project.image && <img className="modal-shot" src={project.image} alt={`${project.title} homepage`} width={1200} height={667} />}
      <p className="modal-summary">{project.summary}</p>
      <div className="tag-row">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="modal-rule" />
      <p className="mini-label">KEY FEATURES</p>
      <ul className="feature-list">{project.features.map(item => <li key={item}>{item}</li>)}</ul>
      {(project.url || project.repo) && <div className="modal-links">
        {project.url && <a className="button button-primary" href={project.url} target="_blank" rel="noreferrer">Visit live site <ArrowUpRight size={16} /></a>}
        {project.repo && <a className={`button ${project.url ? 'button-ghost' : 'button-primary'}`} href={project.repo} target="_blank" rel="noreferrer"><Github size={16} /> View source</a>}
      </div>}
    </motion.div>
  </motion.div>}</AnimatePresence>
}
