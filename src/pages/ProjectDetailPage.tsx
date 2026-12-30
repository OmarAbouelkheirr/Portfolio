import { Link, useParams } from 'react-router-dom'
import { motion, MotionConfig } from 'framer-motion'
import { categoryTone } from '../data/portfolioData.ts'
import { findProject } from '../data/projectCatalog.ts'
import { getProjectScreenshots } from '../data/projectImages.ts'
import { baleghScreenshots } from '../data/baleghImages.ts'
import { howToTrainAIScreenshots } from '../data/howToTrainAIImages.ts'
import { useSpotlight } from '../hooks/useSpotlight.ts'
import { Reveal } from '../components/Reveal.tsx'
import { ArchitectureDiagram } from '../components/ArchitectureDiagram.tsx'
import { getArchitectureDiagram } from '../data/architectureDiagrams.ts'
import { getProjectTheme, type ProjectTheme } from '../data/projectThemes.ts'
import { SmoothLink } from '../components/SmoothLink.tsx'
import { ProjectGallery } from '../components/ProjectGallery.tsx'
import { LanguageToggle } from '../components/LanguageToggle.tsx'
import { useLanguage } from '../i18n/LanguageContext.tsx'
import {
  getCategoryLabel,
  getLocalizedProfile,
  localizeProject,
  localizeScreenshots,
  uiCopy,
} from '../i18n/content.ts'
import { useEffect, type CSSProperties, type ReactNode } from 'react'
import '../styles/projectGallery.css'

function DetailSection({
  id,
  kicker,
  title,
  sub,
  children,
  wide,
}: {
  id: string
  kicker: string
  title: string
  sub?: string
  children?: ReactNode
  wide?: ReactNode
}) {
  return (
    <section id={id} className="dark-detail-section">
      <Reveal>
        <div className="dark-detail-split">
          <header className="dark-detail-head">
            <p className="dark-kicker">{kicker}</p>
            <h2>{title}</h2>
            {sub ? <p className="dark-detail-sub">{sub}</p> : null}
          </header>
          {children ? <div className="dark-detail-content">{children}</div> : null}
        </div>
        {wide ? <div className="dark-detail-wide">{wide}</div> : null}
      </Reveal>
    </section>
  )
}

function HeroMedia({ theme, title }: { theme: ProjectTheme; title: string }) {
  return (
    <motion.div
      className={`dark-detail-hero-media is-${theme.frame}`}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="dark-frame">
        {theme.frame === 'browser' || theme.frame === 'window' ? (
          <div className="dark-frame-bar" aria-hidden="true"><i></i><i></i><i></i></div>
        ) : null}
        {theme.frame === 'phone' ? <div className="dark-frame-notch" aria-hidden="true"></div> : null}
        <img src={theme.heroImage} alt={title} fetchPriority="high" />
      </div>
    </motion.div>
  )
}

export function ProjectDetailPage() {
  const { projectId } = useParams()
  const baseProject = findProject(projectId)
  const spotlight = useSpotlight()
  const { language, direction } = useLanguage()
  const copy = uiCopy[language]
  const localizedProfile = getLocalizedProfile(language)
  const project = baseProject ? localizeProject(baseProject, language) : undefined
  const pageTitle = project ? `${project.title} · ${localizedProfile.name}` : copy.projectNotFound

  useEffect(() => {
    document.title = pageTitle
  }, [pageTitle])

  const baseScreenshots = baseProject
    ? baseProject.id === 'balegh'
      ? baleghScreenshots
      : baseProject.id === 'how-to-train-your-ai'
        ? howToTrainAIScreenshots
        : getProjectScreenshots(baseProject.id)
    : []

  const screenshots = baseProject
    ? localizeScreenshots(baseProject.id, baseScreenshots, language)
    : []

  if (!project) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="dark" dir={direction}>
          <header className="dark-nav">
            <Link to="/" className="dark-brand">
              <span className="dark-brand-dot"></span>
              {localizedProfile.name}
            </Link>
            <div className="dark-nav-actions">
              <LanguageToggle />
              <Link className="dark-resume" to="/">{copy.navProjects}</Link>
            </div>
          </header>
          <div className="dark-missing">
            <h1>{copy.projectNotFound}</h1>
            <Link className="dark-btn" to="/">{copy.backToProjects}</Link>
          </div>
        </div>
      </MotionConfig>
    )
  }

  const tone = categoryTone(project.category)
  const detail = project.detail
  const hasLinks = Boolean(
    project.storeUrl ||
      project.modelUrl ||
      project.demoUrl ||
      project.videoUrl ||
      project.downloadUrl ||
      project.githubUrl,
  )
  const architectureNumber = detail.features?.length ? '07' : '06'
  const challengesNumber = detail.features?.length ? '08' : '07'
  const screenshotsNumber = detail.features?.length ? '09' : '08'
  const diagram = getArchitectureDiagram(project.id)
  const theme = getProjectTheme(project.id)
  const themeStyle = theme
    ? ({ '--dark-accent': theme.accent, '--project-glow': theme.glow } as CSSProperties)
    : undefined

  return (
    <MotionConfig reducedMotion="user">
      <div className={`dark${theme ? ' is-themed' : ''}`} dir={direction} style={themeStyle}>
        <header className="dark-nav">
          <Link to="/" className="dark-brand">
            <span className="dark-brand-dot"></span>
            {localizedProfile.name}
          </Link>
          <nav className="dark-links" aria-label={language === 'ar' ? 'أقسام المشروع' : 'Project sections'}>
            <SmoothLink href="#overview">{copy.navOverview}</SmoothLink>
            <SmoothLink href="#solution">{copy.navSolution}</SmoothLink>
            {detail.features?.length ? <SmoothLink href="#features">{copy.navFeatures}</SmoothLink> : null}
            <SmoothLink href="#architecture">{copy.navArchitecture}</SmoothLink>
          </nav>
          <div className="dark-nav-actions">
            <LanguageToggle />
            <Link className="dark-resume" to="/">{copy.navProjects}</Link>
          </div>
        </header>

        <main className="dark-detail">
          <section
            className={`dark-detail-hero${theme ? ` is-themed is-${theme.frame}` : ''}`}
            ref={spotlight}
            style={theme?.backdrop ? ({ '--hero-backdrop': `url(${theme.backdrop})` } as CSSProperties) : undefined}
          >
            {theme ? <div className="dark-detail-hero-bg" aria-hidden="true"></div> : null}
            <div className="dark-hero-spot" aria-hidden="true"></div>
            <motion.div
              className="dark-detail-hero-inner"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="dark-hero-kicker">
                {getCategoryLabel(project.category, language)} · {project.year}
                {project.live ? (
                  <span className="dark-live dark-live-inline">
                    <span className="dark-live-dot" aria-hidden="true"></span>
                    {copy.live}
                  </span>
                ) : null}
              </p>
              <h1>{project.title}</h1>
              <p className="dark-hero-deck">{project.summary}</p>
              <ul className="dark-tags">
                {project.tags.map((tag) => (
                  <li key={tag} dir="auto">{tag}</li>
                ))}
              </ul>
              <div className="dark-hero-cta">
                {project.storeUrl ? (
                  <a className="dark-btn dark-btn-primary" href={project.storeUrl} target="_blank" rel="noreferrer">
                    {copy.getOnGooglePlay}
                  </a>
                ) : null}
                {project.modelUrl ? (
                  <a
                    className={`dark-btn${!project.storeUrl ? ' dark-btn-primary' : ''}`}
                    href={project.modelUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {copy.viewOnHuggingFace}
                  </a>
                ) : null}
                {project.demoUrl ? (
                  <a
                    className={`dark-btn${!project.storeUrl && !project.modelUrl ? ' dark-btn-primary' : ''}`}
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {copy.openLiveDemo}
                  </a>
                ) : null}
                {project.videoUrl ? (
                  <a
                    className={`dark-btn${!project.storeUrl && !project.modelUrl && !project.demoUrl ? ' dark-btn-primary' : ''}`}
                    href={project.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {copy.watchDemoVideo}
                  </a>
                ) : null}
                {project.downloadUrl ? (
                  <a
                    className={`dark-btn${!project.storeUrl && !project.modelUrl && !project.demoUrl && !project.videoUrl ? ' dark-btn-primary' : ''}`}
                    href={project.downloadUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {copy.downloadApk}
                  </a>
                ) : null}
                {project.githubUrl ? (
                  <a
                    className="dark-btn"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${copy.viewSource}: ${project.title}`}
                  >
                    <svg
                      aria-hidden="true"
                      style={{ width: '1.05rem', height: '1.05rem', fill: 'currentColor', flex: '0 0 auto' }}
                    >
                      <use href="/icons.svg#github-icon" />
                    </svg>
                    {copy.viewSource}
                  </a>
                ) : null}
                {!hasLinks ? <p className="dark-availability">{copy.noLinks}</p> : null}
              </div>
            </motion.div>
            {theme ? <HeroMedia theme={theme} title={project.title} /> : null}
          </section>

          <div className="dark-detail-body">
            <DetailSection id="overview" kicker={copy.overviewKicker} title={copy.overviewTitle}>
              <p className="dark-detail-text">{detail.overview}</p>
            </DetailSection>

            <DetailSection id="problem" kicker={copy.problemKicker} title={copy.problemTitle}>
              <p className="dark-detail-text">{detail.problem}</p>
            </DetailSection>

            <DetailSection id="solution" kicker={copy.solutionKicker} title={copy.solutionTitle}>
              <p className="dark-detail-text">{detail.solution}</p>
            </DetailSection>

            <DetailSection id="role" kicker={copy.roleKicker} title={copy.roleTitle}>
              <p className="dark-detail-text">{detail.role}</p>
            </DetailSection>

            <DetailSection id="stack" kicker={copy.stackKicker} title={copy.stackTitle}>
              <ul className="dark-tags dark-tags-lg">
                {detail.stack.map((item) => (
                  <li key={item} dir="auto">{item}</li>
                ))}
              </ul>
            </DetailSection>

            {detail.features?.length ? (
              <DetailSection id="features" kicker={copy.featuresKicker} title={copy.featuresTitle}>
                <ul className="dark-detail-list">
                  {detail.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </DetailSection>
            ) : null}

            <DetailSection
              id="architecture"
              kicker={`${architectureNumber} · ${copy.architectureLabel}`}
              title={copy.architectureTitle}
              sub={copy.architectureSub}
              wide={
                diagram ? (
                  <ArchitectureDiagram
                    diagram={diagram}
                    tone={tone}
                    label={`${project.title} — ${copy.architectureTitle}`}
                  />
                ) : undefined
              }
            >
              <ul className="dark-detail-list">
                {detail.architecture.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </DetailSection>

            <DetailSection
              id="challenges"
              kicker={`${challengesNumber} · ${copy.challengesLabel}`}
              title={copy.challengesTitle}
            >
              <ul className="dark-detail-list">
                {detail.challenges.map((challenge) => (
                  <li key={challenge}>{challenge}</li>
                ))}
              </ul>
            </DetailSection>

            {screenshots.length > 0 ? (
              <DetailSection
                id="screenshots"
                kicker={`${screenshotsNumber} · ${copy.artifactsLabel}`}
                title={copy.screenshotsTitle}
                wide={<ProjectGallery projectTitle={project.title} screenshots={screenshots} />}
              />
            ) : null}

            <div className="dark-detail-end">
              <Link className="dark-btn" to="/">{copy.backToAllProjects}</Link>
            </div>
          </div>
        </main>
      </div>
    </MotionConfig>
  )
}
