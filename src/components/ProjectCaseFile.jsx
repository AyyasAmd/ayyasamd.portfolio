import { useEffect, useRef } from 'react'
import { asset } from '../lib/content.js'
import ProjectCover from './ProjectCover.jsx'
import { CloseIcon, GitHubIcon } from './Icons.jsx'

function CaseSection({ title, children }) {
  return (
    <section className="case-section">
      <h5>{title}</h5>
      {children}
    </section>
  )
}

export default function ProjectCaseFile({
  project,
  isOpen,
  onOpen,
  onClose,
  triggerRef,
}) {
  const closeRef = useRef(null)
  const hasLinks = Boolean(project.links?.demo || project.links?.repo)

  useEffect(() => {
    if (!isOpen) return
    requestAnimationFrame(() => {
      closeRef.current?.focus({ preventScroll: true })
    })
  }, [isOpen])

  return (
    <article className={`project ${isOpen ? 'is-open' : ''}`} id={project.slug}>
      <div className="project__row">
        <div className="project__cover">
          <ProjectCover project={project} />
        </div>

        <div className="project__summary">
          <div className="project__meta">
            <span>{project.year}</span>
            <span>{project.role}</span>
          </div>

          <h3>{project.title}</h3>
          <p className="project__subtitle">{project.subtitle}</p>
          <p>{project.summary}</p>

          <ul className="chips" aria-label={`${project.title} stack`}>
            {project.stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <button
            ref={triggerRef}
            type="button"
            className="button button--ghost project__toggle"
            aria-expanded={isOpen}
            aria-controls={`case-${project.slug}`}
            onClick={isOpen ? onClose : onOpen}
          >
            {isOpen ? 'Close case file' : 'Open case file'}
          </button>
        </div>
      </div>

      <div
        className={`case-file ${isOpen ? 'is-open' : ''}`}
        id={`case-${project.slug}`}
        aria-hidden={!isOpen}
        inert={!isOpen ? true : undefined}
      >
        <div className="case-file__inner">
          <div className="case-file__content">
            <div className="case-file__top">
              <h4>{project.title}</h4>
              <button
                ref={closeRef}
                type="button"
                className="icon-button"
                onClick={onClose}
                aria-label={`Close ${project.title} case file`}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="case-file__grid">
              <aside className="case-file__facts" aria-label={`${project.title} details`}>
                <dl>
                  <div>
                    <dt>Role</dt>
                    <dd>{project.role}</dd>
                  </div>
                  <div>
                    <dt>Timeline</dt>
                    <dd>{project.timeline}</dd>
                  </div>
                  {project.team ? (
                    <div>
                      <dt>Team</dt>
                      <dd>{project.team}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt>Stack</dt>
                    <dd>{project.stack.join(', ')}</dd>
                  </div>
                  <div>
                    <dt>Links</dt>
                    <dd className="case-file__links">
                      {project.links?.demo ? (
                        <a href={project.links.demo} target="_blank" rel="noreferrer">
                          Live demo
                        </a>
                      ) : null}
                      {project.links?.repo ? (
                        <a href={project.links.repo} target="_blank" rel="noreferrer">
                          <GitHubIcon />
                          Repository
                        </a>
                      ) : null}
                      {!hasLinks ? (
                        <span className="case-file__muted">
                          Demo and repository links coming soon.
                        </span>
                      ) : null}
                    </dd>
                  </div>
                </dl>
              </aside>

              <div className="case-file__story">
                {project.problem ? (
                  <CaseSection title="The problem">
                    <p>{project.problem}</p>
                  </CaseSection>
                ) : null}

                {project.features?.length ? (
                  <CaseSection title="What I built">
                    <ul className="feature-list">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </CaseSection>
                ) : null}

                {project.architecture ? (
                  <CaseSection title="How it works">
                    <p>{project.architecture}</p>
                    {project.diagram ? (
                      <img
                        className="case-file__diagram"
                        src={asset(project.diagram)}
                        alt={`${project.title} architecture diagram`}
                        loading="lazy"
                      />
                    ) : null}
                  </CaseSection>
                ) : null}

                {project.decisions?.length ? (
                  <CaseSection title="Decisions and tradeoffs">
                    <ul className="decision-list">
                      {project.decisions.map((decision) => (
                        <li key={decision.choice}>
                          <strong>{decision.choice}</strong> {decision.why}
                        </li>
                      ))}
                    </ul>
                  </CaseSection>
                ) : null}

                {project.challenges?.length ? (
                  <CaseSection title="Hard parts">
                    <ul className="challenge-list">
                      {project.challenges.map((challenge) => (
                        <li key={challenge.problem}>
                          <strong>{challenge.problem}</strong> {challenge.fix}
                        </li>
                      ))}
                    </ul>
                  </CaseSection>
                ) : null}

                {project.result ? (
                  <CaseSection title="Result">
                    <p>{project.result}</p>
                  </CaseSection>
                ) : null}

                {project.next?.length ? (
                  <CaseSection title="What I'd do next">
                    <ul>
                      {project.next.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </CaseSection>
                ) : null}

                {project.learned?.length ? (
                  <CaseSection title="What I learned">
                    <ul>
                      {project.learned.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </CaseSection>
                ) : null}

                {project.gallery?.length ? (
                  <CaseSection title="Screenshots">
                    <div className="gallery">
                      {project.gallery.map((image) => (
                        <figure key={image.src}>
                          <img src={asset(image.src)} alt={image.alt} loading="lazy" />
                          {image.caption ? <figcaption>{image.caption}</figcaption> : null}
                        </figure>
                      ))}
                    </div>
                  </CaseSection>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
