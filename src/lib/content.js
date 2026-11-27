import site from '../content/site.json'
import projects from '../content/projects.json'
import skills from '../content/skills.json'
import timeline from '../content/timeline.json'
import achievements from '../content/achievements.json'

export { site, projects, skills, timeline, achievements }

export function asset(path) {
  if (!path) return ''
  if (/^https?:\/\//.test(path)) return path
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
