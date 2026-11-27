import { asset } from '../lib/content.js'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons.jsx'

export default function Hero({ site }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__status">
            <span className="status-dot" aria-hidden="true" />
            {site.availability}
          </p>

          <h1 id="hero-title">{site.name}</h1>
          <p className="hero__role">{site.role}</p>
          <p className="hero__tagline">{site.tagline}</p>

          <div className="hero__actions">
            <a className="button button--primary" href={asset(site.resume)} download>
              Download CV
            </a>
            <a className="button button--ghost" href="#work">
              Open case files
            </a>
          </div>

          <div className="hero__meta">
            <span>{site.location}</span>
            <span className="hero__socials">
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
              >
                <GitHubIcon />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon />
              </a>
              <a href={`mailto:${site.email}`} aria-label="Send an email">
                <MailIcon />
              </a>
            </span>
          </div>
        </div>

        <div className="hero__portrait">
          <div className="hero__frame">
            <img
              src={asset(site.photo)}
              alt={`${site.name}, full-stack developer`}
              width="768"
              height="1024"
              fetchPriority="high"
            />
          </div>
          <svg
            className="hero__contour"
            viewBox="0 0 600 700"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="currentColor" strokeWidth="1">
              <path d="M-40 520C60 470 120 520 210 470S380 400 470 460S620 500 680 440" />
              <path d="M-40 570C70 520 140 570 230 520S400 450 500 510S630 550 680 490" />
              <path d="M-40 620C80 570 160 620 250 570S420 500 520 560S640 600 680 540" />
              <path d="M-40 670C90 620 180 670 270 620S440 550 540 610S650 650 680 590" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  )
}
