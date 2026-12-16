import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.tsx'
import {
  getLocalizedCareer,
  getLocalizedEducation,
  getLocalizedExperience,
  uiCopy,
} from '../i18n/content.ts'
import { Reveal } from './Reveal.tsx'
import { CareerTimeline } from './CareerTimeline.tsx'

export function ExperienceSection() {
  const { language } = useLanguage()
  const copy = uiCopy[language]
  const experienceItems = getLocalizedExperience(language)
  const educationItem = getLocalizedEducation(language)
  const careerItems = getLocalizedCareer(language)
  const [showTimeline, setShowTimeline] = useState(false)

  return (
    <section className="dark-section dark-section-raise" id="experience">
      <div className="dark-section-head">
        <Reveal>
          <p className="dark-kicker">{copy.experienceKicker}</p>
          <h2>{copy.experienceTitle}</h2>
          <p className="dark-section-deck">{copy.experienceDeck}</p>
        </Reveal>
      </div>

      <div className="exp-layout">
        <div className="exp-list">
          {experienceItems.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08}>
              <article className="exp-card">
                <div className="exp-card-head">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="exp-org">
                      <span>{item.organization}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </p>
                  </div>
                  <span className="exp-period">{item.period}</span>
                </div>

                <p className="exp-summary">{item.summary}</p>

                <ul className="dark-detail-list exp-highlights">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>

                <ul className="dark-tags exp-tags">
                  {item.technologies.map((tech) => (
                    <li key={tech} dir="auto">{tech}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.16}>
            <article className="exp-card exp-education-card">
              <div className="exp-card-head">
                <div>
                  <span className="exp-subkicker">{copy.educationLabel}</span>
                  <h3>{educationItem.degree}</h3>
                  <p className="exp-org">
                    <span>{educationItem.institution}</span>
                    <span aria-hidden="true">·</span>
                    <span>{educationItem.location}</span>
                  </p>
                </div>
                <span className="exp-period">{educationItem.period}</span>
              </div>

              <ul className="dark-detail-list exp-highlights">
                {educationItem.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <div className="exp-timeline-wrap" id="journey">
          <button
            type="button"
            className="dark-btn exp-timeline-toggle"
            aria-expanded={showTimeline}
            onClick={() => setShowTimeline((prev) => !prev)}
          >
            <span>{copy.careerMilestonesLabel} ({careerItems.length})</span>
            <span className={`dark-toggle-arrow${showTimeline ? ' expanded' : ''}`} aria-hidden="true">↓</span>
          </button>

          {showTimeline ? (
            <div className="exp-timeline-body">
              <CareerTimeline items={careerItems} />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
