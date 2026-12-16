import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, MotionConfig } from 'framer-motion'
import { categoryTone } from '../data/portfolioData.ts'
import {
  findProject,
  getNextProject,
  getProjectGalleryScreenshots,
  projects,
} from '../data/projectCatalog.ts'
import { useSpotlight } from '../hooks/useSpotlight.ts'
import { Reveal } from '../components/Reveal.tsx'
import { FlowDiagram } from '../components/FlowDiagram.tsx'
import { SmoothLink } from '../components/SmoothLink.tsx'
import { ProjectGallery } from '../components/ProjectGallery.tsx'
import { ProjectSystemPreview } from '../components/ProjectSystemPreview.tsx'
import { LanguageToggle } from '../components/LanguageToggle.tsx'
import { useLanguage } from '../i18n/LanguageContext.tsx'
import {
  getCategoryLabel,
  getLocalizedProfile,
  localizeProject,
  localizeScreenshots,
  uiCopy,
} from '../i18n/content.ts'
import '../styles/projectGallery.css'

export function ProjectDetailPage() {
  const { projectId } = useParams()
  const baseProject = findProject(projectId)
  const spotlight = useSpotlight()
  const { language, direction } = useLanguage()
  const copy = uiCopy[language]
  const localizedProfile = getLocalizedProfile(language)
  const localizedProjects = useMemo(
    () => projects.map((item) => localizeProject(item, language)),
    [language],
  )
  const project = baseProject ? localizeProject(baseProject, language) : undefined
  const nextProject = baseProject ? getNextProject(baseProject.id, localizedProjects) : undefined

  const baseScreenshots = baseProject ? getProjectGalleryScreenshots(baseProject.id) : []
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
  const arrow = direction === 'rtl' ? '←' : '→'
  const hasLinks = Boolean(project.demoUrl || project.videoUrl || project.downloadUrl || project.githubUrl)
  const hasPreview = screenshots.length > 0 || Boolean(project.previewBlueprint)
  const hasFeatures = Boolean(detail.featureGroups?.length || detail.features?.length)
  const hasArchitecture = Boolean(detail.architectureDiagram || detail.architecture.length)
  const hasDecisions = Boolean(detail.decisions?.length)
  const hasChallenges = Boolean(detail.structuredChallenges?.length || detail.challenges.length)
  const hasStack = detail.stack.length > 0
  const hasResults = Boolean(
    detail.resultsAndLessons &&
      (detail.resultsAndLessons.results.length > 0 || detail.resultsAndLessons.lessons.length > 0),
  )

  let sectionCounter = 0
  const nextNum = () => {
    sectionCounter += 1
    return String(sectionCounter).padStart(2, '0')
  }

  const overviewNum = nextNum()
  const previewNum = hasPreview ? nextNum() : null
  const contributionNum = nextNum()
  const problemNum = nextNum()
  const solutionNum = nextNum()
  const featuresNum = hasFeatures ? nextNum() : null
  const architectureNum = hasArchitecture ? nextNum() : null
  const decisionsNum = hasDecisions ? nextNum() : null
  const challengesNum = hasChallenges ? nextNum() : null
  const stackNum = hasStack ? nextNum() : null
  const resultsNum = hasResults ? nextNum() : null
  const nextProjectNum = nextProject ? nextNum() : null

  return (
    <MotionConfig reducedMotion="user">
      <div className="dark" dir={direction}>
        <header className="dark-nav">
          <Link to="/" className="dark-brand">
            <span className="dark-brand-dot"></span>
            {localizedProfile.name}
          </Link>
          <nav className="dark-links" aria-label={language === 'ar' ? 'أقسام المشروع' : 'Project sections'}>
            <SmoothLink href="#overview">{copy.navOverview}</SmoothLink>
            {hasPreview ? <SmoothLink href="#preview">{copy.navPreview}</SmoothLink> : null}
            <SmoothLink href="#contribution">{copy.navContribution}</SmoothLink>
            {hasArchitecture ? <SmoothLink href="#architecture">{copy.navArchitecture}</SmoothLink> : null}
            {hasDecisions ? <SmoothLink href="#decisions">{copy.navDecisions}</SmoothLink> : null}
          </nav>
          <div className="dark-nav-actions">
            <LanguageToggle />
            <Link className="dark-resume" to="/">{copy.navProjects}</Link>
          </div>
        </header>

        <main className="dark-detail">
          <section className="dark-detail-hero" ref={spotlight}>
            <div className="dark-hero-spot" aria-hidden="true"></div>
            <motion.div
              className="dark-detail-hero-inner"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="dark-hero-kicker">
                {project.productType ?? getCategoryLabel(project.category, language)} · {project.year}
              </p>
              <h1>{project.title}</h1>
              <p className="dark-hero-deck">{project.summary}</p>

              <dl className="case-meta-strip">
                <div>
                  <dt>{copy.metaRole}</dt>
                  <dd>{project.roleShort ?? getCategoryLabel(project.category, language)}</dd>
                </div>
                <div>
                  <dt>{copy.metaCategory}</dt>
                  <dd>{getCategoryLabel(project.category, language)}</dd>
                </div>
                <div>
                  <dt>{copy.metaYear}</dt>
                  <dd>{project.year}</dd>
                </div>
                {project.status ? (
                  <div>
                    <dt>{copy.metaStatus}</dt>
                    <dd>{project.status}</dd>
                  </div>
                ) : null}
              </dl>

              <div className="dark-hero-cta">
                {project.demoUrl ? (
                  <a className="dark-btn dark-btn-primary" href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    {copy.openLiveDemo}
                  </a>
                ) : null}
                {project.videoUrl ? (
                  <a
                    className={`dark-btn${!project.demoUrl ? ' dark-btn-primary' : ''}`}
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {copy.watchDemoVideo}
                  </a>
                ) : null}
                {project.downloadUrl ? (
                  <a
                    className={`dark-btn${!project.demoUrl && !project.videoUrl ? ' dark-btn-primary' : ''}`}
                    href={project.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {copy.downloadApk}
                  </a>
                ) : null}
                {project.githubUrl ? (
                  <a
                    className="dark-btn"
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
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
          </section>

          <div className="dark-detail-body case-study-body">
            {/* 01. Project Overview */}
            <section id="overview" className="dark-detail-section">
              <Reveal>
                <p className="dark-kicker">{overviewNum} · {copy.overviewLabel}</p>
                <h2>{copy.overviewTitle}</h2>
                <p className="dark-detail-text">{detail.overview}</p>
              </Reveal>
            </section>

            {/* 02. Product Preview */}
            {hasPreview && previewNum ? (
              <section id="preview" className="dark-detail-section">
                <Reveal>
                  <p className="dark-kicker">{previewNum} · {copy.previewLabel}</p>
                  <h2>{copy.previewTitle}</h2>
                  {screenshots.length > 0 ? (
                    <ProjectGallery
                      projectTitle={project.title}
                      screenshots={screenshots}
                      videoUrl={project.videoUrl}
                    />
                  ) : project.previewBlueprint ? (
                    <div className="case-blueprint-wrap">
                      <ProjectSystemPreview blueprint={project.previewBlueprint} tone={tone} />
                    </div>
                  ) : null}
                </Reveal>
              </section>
            ) : null}

            {/* 03. My Contribution */}
            <section id="contribution" className="dark-detail-section">
              <Reveal>
                <p className="dark-kicker">{contributionNum} · {copy.contributionLabel}</p>
                <h2>{copy.contributionTitle}</h2>
                <p className="dark-detail-text">{detail.role}</p>
                {detail.contributions && detail.contributions.length > 0 ? (
                  <div className="case-contrib-grid">
                    {detail.contributions.map((group) => (
                      <div className="case-contrib-card" key={group.area}>
                        <h3>{group.area}</h3>
                        <ul className="dark-detail-list">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </Reveal>
            </section>

            {/* 04. Business Problem */}
            <section id="problem" className="dark-detail-section">
              <Reveal>
                <p className="dark-kicker">{problemNum} · {copy.problemLabel}</p>
                <h2>{copy.problemTitle}</h2>
                <p className="dark-detail-text">{detail.problem}</p>
              </Reveal>
            </section>

            {/* 05. Engineering Solution */}
            <section id="solution" className="dark-detail-section">
              <Reveal>
                <p className="dark-kicker">{solutionNum} · {copy.solutionLabel}</p>
                <h2>{copy.solutionTitle}</h2>
                <p className="dark-detail-text">{detail.solution}</p>
              </Reveal>
            </section>

            {/* 06. Key Features */}
            {hasFeatures && featuresNum ? (
              <section id="features" className="dark-detail-section">
                <Reveal>
                  <p className="dark-kicker">{featuresNum} · {copy.featuresLabel}</p>
                  <h2>{copy.featuresTitle}</h2>
                  {detail.featureGroups && detail.featureGroups.length > 0 ? (
                    <div className="case-feature-groups">
                      {detail.featureGroups.map((group) => (
                        <div className="case-feature-group" key={group.group}>
                          <h3>{group.group}</h3>
                          <ul className="dark-detail-list">
                            {group.items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : detail.features ? (
                    <ul className="dark-detail-list">
                      {detail.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  ) : null}
                </Reveal>
              </section>
            ) : null}

            {/* 07. System Architecture */}
            {hasArchitecture && architectureNum ? (
              <section id="architecture" className="dark-detail-section">
                <Reveal>
                  <p className="dark-kicker">{architectureNum} · {copy.architectureLabel}</p>
                  <h2>{copy.architectureTitle}</h2>
                  <FlowDiagram
                    steps={detail.architecture}
                    diagram={detail.architectureDiagram}
                    tone={tone}
                  />
                </Reveal>
              </section>
            ) : null}

            {/* 08. Engineering Decisions */}
            {hasDecisions && decisionsNum && detail.decisions ? (
              <section id="decisions" className="dark-detail-section">
                <Reveal>
                  <p className="dark-kicker">{decisionsNum} · {copy.decisionsLabel}</p>
                  <h2>{copy.decisionsTitle}</h2>
                  <div className="case-decisions-list">
                    {detail.decisions.map((item) => (
                      <article className="case-decision-card" key={item.title}>
                        <h3>{item.title}</h3>
                        <dl className="case-decision-grid">
                          <div>
                            <dt>{copy.decisionContext}</dt>
                            <dd>{item.context}</dd>
                          </div>
                          <div>
                            <dt>{copy.decisionConstraint}</dt>
                            <dd>{item.constraint}</dd>
                          </div>
                          <div>
                            <dt>{copy.decisionChoice}</dt>
                            <dd>{item.decision}</dd>
                          </div>
                          <div>
                            <dt>{copy.decisionReasoning}</dt>
                            <dd>{item.reasoning}</dd>
                          </div>
                          <div>
                            <dt>{copy.decisionTradeoffs}</dt>
                            <dd>{item.tradeoffs}</dd>
                          </div>
                          {item.outcome ? (
                            <div>
                              <dt>{copy.decisionOutcome}</dt>
                              <dd>{item.outcome}</dd>
                            </div>
                          ) : null}
                        </dl>
                      </article>
                    ))}
                  </div>
                </Reveal>
              </section>
            ) : null}

            {/* 09. Technical Challenges */}
            {hasChallenges && challengesNum ? (
              <section id="challenges" className="dark-detail-section">
                <Reveal>
                  <p className="dark-kicker">{challengesNum} · {copy.challengesLabel}</p>
                  <h2>{copy.challengesTitle}</h2>
                  {detail.structuredChallenges && detail.structuredChallenges.length > 0 ? (
                    <div className="case-challenges-list">
                      {detail.structuredChallenges.map((item, idx) => (
                        <details className="case-challenge-card" key={item.title} open={idx === 0}>
                          <summary>
                            <span>{item.title}</span>
                            <span className="case-challenge-chevron" aria-hidden="true">+</span>
                          </summary>
                          <dl className="case-challenge-body">
                            <div>
                              <dt>{copy.challengeDifficulty}</dt>
                              <dd>{item.difficulty}</dd>
                            </div>
                            <div>
                              <dt>{copy.challengeApproach}</dt>
                              <dd>{item.approach}</dd>
                            </div>
                            <div>
                              <dt>{copy.challengeSolution}</dt>
                              <dd>{item.solution}</dd>
                            </div>
                            <div>
                              <dt>{copy.challengeOutcome}</dt>
                              <dd>{item.outcome}</dd>
                            </div>
                          </dl>
                        </details>
                      ))}
                    </div>
                  ) : (
                    <ul className="dark-detail-list">
                      {detail.challenges.map((challenge) => (
                        <li key={challenge}>{challenge}</li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              </section>
            ) : null}

            {/* 10. Technology Stack */}
            {hasStack && stackNum ? (
              <section id="stack" className="dark-detail-section">
                <Reveal>
                  <p className="dark-kicker">{stackNum} · {copy.stackLabel}</p>
                  <h2>{copy.stackTitle}</h2>
                  <ul className="dark-tags dark-tags-lg">
                    {detail.stack.map((item) => (
                      <li key={item} dir="auto">{item}</li>
                    ))}
                  </ul>
                </Reveal>
              </section>
            ) : null}

            {/* 11. Results & Lessons Learned */}
            {hasResults && resultsNum && detail.resultsAndLessons ? (
              <section id="results" className="dark-detail-section">
                <Reveal>
                  <p className="dark-kicker">{resultsNum} · {copy.resultsLabel}</p>
                  <h2>{copy.resultsTitle}</h2>
                  <div className="case-results-grid">
                    {detail.resultsAndLessons.results.length > 0 ? (
                      <div className="case-results-col">
                        <h3>{copy.resultsSubhead}</h3>
                        <ul className="dark-detail-list">
                          {detail.resultsAndLessons.results.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                    {detail.resultsAndLessons.lessons.length > 0 ? (
                      <div className="case-results-col">
                        <h3>{copy.lessonsSubhead}</h3>
                        <ul className="dark-detail-list">
                          {detail.resultsAndLessons.lessons.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </Reveal>
              </section>
            ) : null}

            {/* 12. Next Project */}
            {nextProject && nextProjectNum ? (
              <section id="next-project" className="dark-detail-section case-next-section">
                <Reveal>
                  <p className="dark-kicker">{nextProjectNum} · {copy.nextProjectLabel}</p>
                  <Link className="case-next-card" to={`/projects/${nextProject.id}`}>
                    <div>
                      <span className="case-next-type">
                        {nextProject.productType ?? getCategoryLabel(nextProject.category, language)} · {nextProject.year}
                      </span>
                      <h3>{nextProject.title}</h3>
                      <p>{nextProject.summary}</p>
                    </div>
                    <span className="dark-card-go">
                      <span>{copy.viewCaseStudy}</span>
                      <span className="dark-arrow" aria-hidden="true">{arrow}</span>
                    </span>
                  </Link>
                </Reveal>
              </section>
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
