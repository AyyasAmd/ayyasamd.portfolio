import { useEffect, useRef, useState } from 'react'
import ProjectCaseFile from './ProjectCaseFile.jsx'

export default function Projects({ projects }) {
  const [openSlug, setOpenSlug] = useState(null)
  const triggers = useRef({})

  useEffect(() => {
    const syncFromHash = () => {
      const slug = window.location.hash.replace('#', '')
      if (projects.some((project) => project.slug === slug)) {
        setOpenSlug(slug)
        requestAnimationFrame(() => {
          document
            .getElementById(`case-${slug}`)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
      } else {
        setOpenSlug(null)
      }
    }

    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [projects])

  useEffect(() => {
    if (!openSlug) return
    const onKey = (event) => {
      if (event.key === 'Escape') closeCase()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [openSlug])

  function openCase(slug) {
    setOpenSlug(slug)
    window.history.replaceState(null, '', `#${slug}`)
    requestAnimationFrame(() => {
      document
        .getElementById(`case-${slug}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  function closeCase() {
    const slug = openSlug
    setOpenSlug(null)
    window.history.replaceState(
      null,
      '',
      window.location.pathname + window.location.search,
    )
    if (slug) triggers.current[slug]?.focus({ preventScroll: true })
  }

  return (
    <section className="section section--work" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="section__head">
          <h2 id="work-title">Case files</h2>
          <p>
            Three systems, three problems, and the decisions behind them. Open one
            to see how it was built.
          </p>
        </div>

        <div className="projects">
          {projects.map((project) => (
            <ProjectCaseFile
              key={project.slug}
              project={project}
              isOpen={openSlug === project.slug}
              onOpen={() => openCase(project.slug)}
              onClose={closeCase}
              triggerRef={(node) => {
                triggers.current[project.slug] = node
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
