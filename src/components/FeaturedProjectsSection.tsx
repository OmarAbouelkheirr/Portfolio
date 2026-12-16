import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { categoryTone } from '../data/portfolioData.ts'
import { getProjectCover, type PortfolioProject } from '../data/projectCatalog.ts'
import { useLanguage } from '../i18n/LanguageContext.tsx'
import { getCategoryLabel, uiCopy } from '../i18n/content.ts'
import { Reveal } from './Reveal.tsx'
import { AppMock } from './AppMock.tsx'
import { ProjectSystemPreview } from './ProjectSystemPreview.tsx'

interface FeaturedProjectsSectionProps {
  projects: PortfolioProject[]
}

export function FeaturedProjectsSection({ projects }: FeaturedProjectsSectionProps) {
  const { language, direction } = useLanguage()
  const copy = uiCopy[language]
  const arrow = direction === 'rtl' ? '←' : '→'

  if (projects.length === 0) return null

  return (
    <section className="dark-section dark-featured-section" id="featured-projects">
      <div className="dark-section-head">
        <Reveal>
          <p className="dark-kicker">{copy.selectedWorkKicker}</p>
          <h2>{copy.featuredProjectsTitle}</h2>
          <p className="dark-section-deck">{copy.featuredProjectsDeck}</p>
        </Reveal>
      </div>

      <div className="featured-list">
        {projects.map((project, index) => {
          const tone = categoryTone(project.category)
          const coverImage = getProjectCover(project.id)
          const isReversed = index % 2 === 1
          const visibleStack = (project.featuredTags ?? project.tags).slice(0, 5)

          return (
            <Reveal key={project.id} delay={Math.min(index * 0.08, 0.2)}>
              <article
                className={`featured-item${isReversed ? ' is-reversed' : ''}`}
                style={{ '--card-tone': tone } as CSSProperties}
              >
                <Link
                  to={`/projects/${project.id}`}
                  className="featured-media-link"
                  aria-label={`${project.title} — ${copy.viewCaseStudy}`}
                >
                  <div className="featured-media">
                    {coverImage ? (
                      <img
                        src={coverImage}
                        alt={`${project.title} — ${project.productType ?? getCategoryLabel(project.category, language)}`}
                        loading={index === 0 ? 'eager' : 'lazy'}
                      />
                    ) : project.previewBlueprint ? (
                      <ProjectSystemPreview blueprint={project.previewBlueprint} tone={tone} />
                    ) : (
                      <AppMock tone={tone} seed={project.id} tall />
                    )}
                  </div>
                </Link>

                <div className="featured-content">
                  <div className="featured-meta">
                    <span className="featured-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="featured-type" style={{ color: tone }}>
                      {project.productType ?? getCategoryLabel(project.category, language)}
                    </span>
                    <span className="featured-year">{project.year}</span>
                  </div>

                  <h3>
                    <Link to={`/projects/${project.id}`}>{project.title}</Link>
                  </h3>

                  <p className="featured-summary">{project.summary}</p>

                  {project.roleShort ? (
                    <div className="featured-role">
                      <span className="featured-label">{copy.myRoleLabel}</span>
                      <strong>{project.roleShort}</strong>
                    </div>
                  ) : null}

                  {project.highlights && project.highlights.length > 0 ? (
                    <div className="featured-highlights-block">
                      <span className="featured-label">{copy.highlightsLabel}</span>
                      <ul className="featured-highlights">
                        {project.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  <ul className="dark-tags featured-tags" aria-label={copy.techStackLabel}>
                    {visibleStack.map((tag) => (
                      <li key={tag} dir="auto">{tag}</li>
                    ))}
                  </ul>

                  <div className="featured-actions">
                    <Link className="dark-btn dark-btn-primary" to={`/projects/${project.id}`}>
                      <span>{copy.viewCaseStudy}</span>
                      <span className="dark-arrow" aria-hidden="true">{arrow}</span>
                    </Link>

                    {project.demoUrl ? (
                      <a
                        className="dark-btn"
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {copy.liveDemo}
                      </a>
                    ) : null}

                    {project.videoUrl ? (
                      <a
                        className="dark-btn"
                        href={project.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {copy.watchDemo}
                      </a>
                    ) : null}

                    {project.githubUrl ? (
                      <a
                        className="dark-btn dark-btn-ghost featured-source-btn"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${copy.sourceCode}: ${project.title}`}
                      >
                        <svg className="dark-btn-icon" aria-hidden="true">
                          <use href="/icons.svg#github-icon" />
                        </svg>
                        {copy.sourceCode}
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
