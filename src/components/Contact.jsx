import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from './Icons.jsx'

export default function Contact({ site }) {
  return (
    <section className="section section--contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact">
        <div className="contact__copy">
          <h2 id="contact-title">Let's talk about an internship.</h2>
          <p>
            I'm looking for a software engineering internship where I can work on
            real products. The fastest way to reach me is email.
          </p>
        </div>

        <div className="contact__links">
          <a className="contact__email" href={`mailto:${site.email}`}>
            <MailIcon />
            <span>{site.email}</span>
          </a>
          <a href={`tel:${site.phoneHref}`}>
            <PhoneIcon />
            <span>{site.phone}</span>
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon />
            <span>LinkedIn</span>
          </a>
          <a href={site.github} target="_blank" rel="noreferrer">
            <GitHubIcon />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  )
}
