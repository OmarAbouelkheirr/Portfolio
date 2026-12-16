import { useMemo, useState, type CSSProperties, type FocusEvent, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import {
  CATEGORY_FILTERS,
  categoryTone,
  type Category,
} from '../data/portfolioData.ts'
import {
  getFeaturedProjects,
  getOtherProjects,
  getProjectCover,
  projects,
  type PortfolioProject,
} from '../data/projectCatalog.ts'
import { useSpotlight } from '../hooks/useSpotlight.ts'
import { Reveal } from '../components/Reveal.tsx'
import { AppMock } from '../components/AppMock.tsx'
import { FeaturedProjectsSection } from '../components/FeaturedProjectsSection.tsx'
import { ExperienceSection } from '../components/ExperienceSection.tsx'
import { ProjectSystemPreview } from '../components/ProjectSystemPreview.tsx'
import { CoursesSection } from '../components/CoursesSection.tsx'
import { CertificatesSection } from '../components/CertificatesSection.tsx'
import { SmoothLink } from '../components/SmoothLink.tsx'
import { LanguageToggle } from '../components/LanguageToggle.tsx'
import { useLanguage } from '../i18n/LanguageContext.tsx'
import {
  getCategoryLabel,
  getFilterLabel,
  getLocalizedAbout,
  getLocalizedExpertise,
  getLocalizedProfile,
  localizeProject,
  uiCopy,
} from '../i18n/content.ts'

const INITIAL_OTHER_PROJECTS = 6

function ProjectCard({
  project,
  tone,
}: {
  project: PortfolioProject
  tone: string
}) {
  const { language, direction } = useLanguage()
  const copy = uiCopy[language]
  const coverImage = getProjectCover(project.id)
  const visibleTags = project.tags.slice(0, 4)
  const arrow = direction === 'rtl' ? '←' : '→'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        to={`/projects/${project.id}`}
        className="dark-card"
        style={{ '--card-tone': tone } as CSSProperties}
      >
        <div className="dark-card-media dark-card-media-ratio">
          <div className="dark-card-media-inner">
            {coverImage ? (
              <img
                src={coverImage}
                alt={`${project.title} — ${copy.screenshotsTitle}`}
                loading="lazy"
              />
            ) : project.previewBlueprint ? (
              <ProjectSystemPreview blueprint={project.previewBlueprint} tone={tone} compact />
            ) : (
              <AppMock tone={tone} seed={project.id} />
            )}
          </div>
        </div>
        <div className="dark-card-body">
          <div className="dark-card-meta">
            <span className="dark-card-cat" style={{ color: tone }}>
              {getCategoryLabel(project.category, language)}
            </span>
            <span className="dark-card-year">{project.year}</span>
          </div>
          <h3>{project.title}</h3>
          <p className="dark-card-summary">{project.summary}</p>
          <ul className="dark-tags">
            {visibleTags.map((tag) => (
              <li key={tag} dir="auto">{tag}</li>
            ))}
          </ul>
          <span className="dark-card-go">
            <span>{copy.openCaseStudy}</span>
            <span className="dark-arrow" aria-hidden="true">{arrow}</span>
          </span>
        </div>
      </Link>
    </motion.div>
  )
}

function closeMenuOnBlur(event: FocusEvent<HTMLDetailsElement>) {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    event.currentTarget.open = false
  }
}

function closeMenuOnEscape(event: KeyboardEvent<HTMLDetailsElement>) {
  if (event.key !== 'Escape' || !event.currentTarget.open) return
  event.preventDefault()
  event.currentTarget.open = false
  event.currentTarget.querySelector('summary')?.focus()
}

export function HomePage() {
  const [filter, setFilter] = useState<'All' | Category>('All')
  const [showAllOther, setShowAllOther] = useState(false)
  const spotlight = useSpotlight()
  const { language, direction } = useLanguage()
  const copy = uiCopy[language]
  const localizedProfile = getLocalizedProfile(language)
  const localizedAbout = getLocalizedAbout(language)
  const localizedExpertise = getLocalizedExpertise(language)
  const localizedProjects = useMemo(
    () => projects.map((project) => localizeProject(project, language)),
    [language],
  )

  const featuredProjects = useMemo(
    () => getFeaturedProjects(localizedProjects),
    [localizedProjects],
  )

  const otherProjects = useMemo(
    () => getOtherProjects(localizedProjects),
    [localizedProjects],
  )

  const filteredProjects = useMemo(() => {
    if (filter === 'All') {
      return otherProjects
    }
    return localizedProjects.filter((project) => project.category === filter)
  }, [filter, localizedProjects, otherProjects])

  const displayedOtherProjects = useMemo(() => {
    if (filter !== 'All' || showAllOther) {
      return filteredProjects
    }
    return filteredProjects.slice(0, INITIAL_OTHER_PROJECTS)
  }, [filter, filteredProjects, showAllOther])

  const sectionLinks = [
    { href: '#featured-projects', label: copy.navFeatured },
    { href: '#experience', label: copy.navExperience },
    { href: '#projects', label: copy.navProjects },
    { href: '#expertise', label: copy.navExpertise },
    { href: '#awards', label: copy.awardsTitle, mobileOnly: true },
    { href: '#courses', label: copy.navCourses, mobileOnly: true },
    { href: '#certificates', label: copy.navCertificates, mobileOnly: true },
    { href: '#about', label: copy.navAbout, mobileOnly: true },
    { href: '#contact', label: copy.contact },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <div className="dark" dir={direction}>
        <header className="dark-nav dark-home-nav">
          <Link to="/" className="dark-brand">
            <span className="dark-brand-dot"></span>
            {localizedProfile.name}
          </Link>
          <nav className="dark-links" aria-label={copy.siteNavigation}>
            {sectionLinks.filter((link) => !link.mobileOnly).map(({ href, label }) => (
              <SmoothLink key={href} href={href}>{label}</SmoothLink>
            ))}
          </nav>
          <div className="dark-nav-actions">
            <LanguageToggle />
            <a className="dark-resume" href="/resume.pdf" download>{copy.resume}</a>
            <details className="dark-mobile-menu" onBlur={closeMenuOnBlur} onKeyDown={closeMenuOnEscape}>
              <summary aria-label={copy.menu}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                  <path className="dark-menu-open-icon" d="M4 7h16M4 12h16M4 17h16" />
                  <path className="dark-menu-close-icon" d="m6 6 12 12M18 6 6 18" />
                </svg>
              </summary>
              <nav className="dark-mobile-links" aria-label={copy.siteNavigation}>
                {sectionLinks.map(({ href, label }) => (
                  <a key={href} href={href} onClick={(event) => {
                    const menu = event.currentTarget.closest('details')
                    if (menu) menu.open = false
                  }}>{label}</a>
                ))}
              </nav>
            </details>
          </div>
        </header>

        {/* 1. Hero Section */}
        <section className="dark-hero" ref={spotlight}>
          <div className="dark-hero-spot" aria-hidden="true"></div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="dark-hero-inner"
          >
            <p className="dark-hero-kicker">{copy.heroKicker}</p>
            <h1 className="dark-hero-title">
              {copy.heroHeading}
              <em>{copy.heroAccent}</em>
            </h1>
            <p className="dark-hero-deck">{copy.heroDeck}</p>
            <div className="dark-hero-cta">
              <SmoothLink className="dark-btn dark-btn-primary" href="#featured-projects">
                {copy.viewWork}
              </SmoothLink>
              <a className="dark-btn" href="/resume.pdf" download>
                {copy.downloadResume}
              </a>
              <a
                className="dark-btn dark-btn-ghost dark-hero-social"
                href={localizedProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <svg className="dark-btn-icon" aria-hidden="true">
                  <use href="/icons.svg#github-icon" />
                </svg>
                {copy.github}
              </a>
              <a
                className="dark-btn dark-btn-ghost dark-hero-social"
                href={localizedProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg className="dark-btn-icon" aria-hidden="true">
                  <use href="/icons.svg#linkedin-icon" />
                </svg>
                {copy.linkedin}
              </a>
            </div>
          </motion.div>
        </section>

        {/* 2. Featured Projects */}
        <FeaturedProjectsSection projects={featuredProjects} />

        {/* 3. Professional Experience */}
        <ExperienceSection />

        {/* 4. Other Projects */}
        <section className="dark-section" id="projects">
          <div className="dark-section-head">
            <Reveal>
              <p className="dark-kicker">{copy.theWork}</p>
              <h2>{copy.projectsTitle}</h2>
              <p className="dark-section-deck">{copy.projectsDeck}</p>
            </Reveal>
          </div>

          <div className="dark-filters" role="group" aria-label={copy.projectsTitle}>
            {CATEGORY_FILTERS.map((category) => (
              <button
                key={category}
                type="button"
                className={`dark-filter${filter === category ? ' is-active' : ''}`}
                aria-pressed={filter === category}
                onClick={() => {
                  setFilter(category)
                  if (category !== 'All') setShowAllOther(true)
                }}
              >
                {getFilterLabel(category, language)}
              </button>
            ))}
          </div>

          <div className="dark-grid">
            <AnimatePresence mode="popLayout">
              {displayedOtherProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  tone={categoryTone(project.category)}
                />
              ))}
            </AnimatePresence>
          </div>

          {filter === 'All' && filteredProjects.length > INITIAL_OTHER_PROJECTS ? (
            <div className="dark-projects-more">
              <button
                type="button"
                className="dark-btn dark-toggle-btn"
                onClick={() => setShowAllOther((prev) => !prev)}
              >
                <span>
                  {showAllOther
                    ? copy.showFewerProjects
                    : `${copy.showMoreProjects} (${filteredProjects.length - INITIAL_OTHER_PROJECTS})`}
                </span>
                <span className={`dark-toggle-arrow${showAllOther ? ' expanded' : ''}`} aria-hidden="true">
                  ↓
                </span>
              </button>
            </div>
          ) : null}
        </section>

        {/* 5. Technical Expertise */}
        <section className="dark-section dark-section-raise" id="expertise">
          <div className="dark-section-head">
            <Reveal>
              <p className="dark-kicker">{copy.capabilities}</p>
              <h2>{copy.expertiseTitle}</h2>
              <p className="dark-section-deck">{copy.expertiseDeck}</p>
            </Reveal>
          </div>
          <div className="dark-expertise">
            {localizedExpertise.map((item, index) => (
              <Reveal key={item.title} delay={Math.min(index * 0.05, 0.35)}>
                <div className="dark-expertise-item">
                  <span className="dark-expertise-num">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 6. Awards & Achievements */}
        <section className="dark-section dark-awards" id="awards" aria-labelledby="awards-title">
          <div className="dark-section-head">
            <Reveal>
              <p className="dark-kicker">{copy.awardsKicker}</p>
              <h2 id="awards-title">{copy.awardsTitle}</h2>
            </Reveal>
          </div>
          <article className="dark-award-card">
            <div className="dark-award-details">
              <p className="dark-award-event">{copy.marsAwardEvent}</p>
              <h3><bdi lang="en">Mars Life Line</bdi></h3>
              <p className="dark-award-result">{copy.marsAwardResult}</p>
              <p className="dark-award-summary">{copy.marsAwardSummary}</p>
            </div>
            <a
              className="dark-btn dark-award-link"
              href="https://baraa404.github.io/mars-life-line-game/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.marsAwardPlay}
            </a>
          </article>
        </section>

        {/* 7. Courses */}
        <CoursesSection />

        {/* 8. Certificates */}
        <CertificatesSection />

        {/* 9. About & Contact */}
        <section className="dark-section" id="about">
          <Reveal>
            <div className="dark-about">
              <p className="dark-kicker">{localizedAbout.heading}</p>
              <p className="dark-about-text">{localizedAbout.body}</p>
            </div>
          </Reveal>
        </section>

        <footer className="dark-footer" id="contact">
          <div className="dark-footer-inner">
            <Reveal>
              <p className="dark-kicker">{copy.contact}</p>
              <h2>{copy.footerTitle}</h2>
              <p className="dark-footer-deck">{copy.footerDeck}</p>
              <div className="dark-footer-email-row">
                <a className="dark-btn dark-btn-primary" href={`mailto:${localizedProfile.email}`}>
                  {localizedProfile.email}
                </a>
              </div>
              <div className="dark-hero-cta">
                <a className="dark-btn" href={localizedProfile.linkedin} target="_blank" rel="noopener noreferrer">{copy.linkedin}</a>
                <a className="dark-btn" href={localizedProfile.telegram} target="_blank" rel="noopener noreferrer">{copy.telegram}</a>
                <a className="dark-btn" href={localizedProfile.whatsapp} target="_blank" rel="noopener noreferrer">{copy.whatsapp}</a>
                <a className="dark-btn" href={localizedProfile.youtube} target="_blank" rel="noopener noreferrer">{copy.youtube}</a>
              </div>
              <p className="dark-footer-meta">{localizedProfile.location} · {localizedProfile.phone}</p>
            </Reveal>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}
