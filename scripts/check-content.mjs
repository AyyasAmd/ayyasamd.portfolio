import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const contentDir = resolve(root, 'src/content')
const errors = []

function readJson(file) {
  try {
    return JSON.parse(readFileSync(resolve(contentDir, file), 'utf8'))
  } catch (error) {
    errors.push(`${file}: ${error.message}`)
    return null
  }
}

function requireString(value, label) {
  if (typeof value !== 'string' || value.trim() === '') {
    errors.push(`${label} must be a non-empty string`)
  }
}

function requireStringOrEmpty(value, label) {
  if (typeof value !== 'string') {
    errors.push(`${label} must be a string`)
  }
}

function requireArray(value, label) {
  if (!Array.isArray(value)) {
    errors.push(`${label} must be an array`)
    return []
  }
  return value
}

const site = readJson('site.json')
const projects = readJson('projects.json')
const skills = readJson('skills.json')
const timeline = readJson('timeline.json')
const achievements = readJson('achievements.json')

if (site) {
  for (const key of [
    'name',
    'role',
    'tagline',
    'location',
    'availability',
    'email',
    'phone',
    'phoneHref',
    'linkedin',
    'github',
    'resume',
    'photo',
  ]) {
    requireString(site[key], `site.${key}`)
  }

  const about = requireArray(site.about, 'site.about')
  if (about.length === 0) errors.push('site.about must contain at least one paragraph')
  about.forEach((paragraph, index) =>
    requireString(paragraph, `site.about[${index}]`),
  )

  requireArray(site.facts, 'site.facts').forEach((fact, index) => {
    requireString(fact.label, `site.facts[${index}].label`)
    requireString(fact.value, `site.facts[${index}].value`)
  })
}

if (projects) {
  const list = requireArray(projects, 'projects')
  if (list.length === 0) errors.push('projects must contain at least one project')

  const slugs = new Set()
  list.forEach((project, index) => {
    const label = `projects[${index}]`
    for (const key of [
      'slug',
      'title',
      'subtitle',
      'year',
      'motif',
      'summary',
      'role',
      'timeline',
      'problem',
      'architecture',
      'result',
    ]) {
      requireString(project[key], `${label}.${key}`)
    }

    if (project.slug) {
      if (slugs.has(project.slug)) errors.push(`${label}.slug is duplicated`)
      slugs.add(project.slug)
    }

    requireArray(project.stack, `${label}.stack`)
    requireArray(project.features, `${label}.features`)
    requireArray(project.next, `${label}.next`)
    requireArray(project.learned, `${label}.learned`)
    requireArray(project.gallery, `${label}.gallery`)
    requireArray(project.decisions, `${label}.decisions`)
    requireArray(project.challenges, `${label}.challenges`)

    if (typeof project.links !== 'object' || project.links === null) {
      errors.push(`${label}.links must be an object`)
    } else {
      requireStringOrEmpty(project.links.demo ?? '', `${label}.links.demo`)
      requireStringOrEmpty(project.links.repo ?? '', `${label}.links.repo`)
    }
  })
}

if (skills) {
  requireArray(skills, 'skills').forEach((group, index) => {
    requireString(group.group, `skills[${index}].group`)
    requireArray(group.items, `skills[${index}].items`)
  })
}

if (timeline) {
  requireArray(timeline, 'timeline').forEach((item, index) => {
    requireString(item.year, `timeline[${index}].year`)
    requireString(item.title, `timeline[${index}].title`)
    requireString(item.place, `timeline[${index}].place`)
  })
}

if (achievements) {
  requireArray(achievements, 'achievements').forEach((item, index) => {
    requireString(item.label, `achievements[${index}].label`)
    requireString(item.title, `achievements[${index}].title`)
    requireString(item.detail, `achievements[${index}].detail`)
  })
}

if (errors.length > 0) {
  console.error('Content check failed:')
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

console.log(
  `Content check passed: ${projects.length} projects, ${skills.length} skill groups, ${timeline.length} education entries, ${achievements.length} achievements.`,
)
