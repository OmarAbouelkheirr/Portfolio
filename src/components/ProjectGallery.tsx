import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import type { ProjectScreenshot } from '../data/projectImages.ts'
import { useLanguage } from '../i18n/LanguageContext.tsx'
import { uiCopy } from '../i18n/content.ts'

interface ProjectGalleryProps {
  projectTitle: string
  screenshots: ProjectScreenshot[]
  videoUrl?: string
}

function ChevronLeftIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.5 5 7.5 12l7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9.5 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  )
}

export function ProjectGallery({ projectTitle, screenshots, videoUrl }: ProjectGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const touchStartX = useRef<number | null>(null)
  const { language, direction } = useLanguage()
  const copy = uiCopy[language]

  const safeIndex = screenshots.length > 0 ? Math.min(selectedIndex, screenshots.length - 1) : 0

  const close = useCallback(() => setLightboxOpen(false), [])

  const showPrevious = useCallback(() => {
    setSelectedIndex((current) => (current - 1 + screenshots.length) % screenshots.length)
  }, [screenshots.length])

  const showNext = useCallback(() => {
    setSelectedIndex((current) => (current + 1) % screenshots.length)
  }, [screenshots.length])

  useEffect(() => {
    setSelectedIndex(0)
    setLightboxOpen(false)
  }, [projectTitle])

  useEffect(() => {
    if (!lightboxOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') {
        if (direction === 'rtl') showNext()
        else showPrevious()
      }
      if (event.key === 'ArrowRight') {
        if (direction === 'rtl') showPrevious()
        else showNext()
      }
    }

    document.body.classList.add('gallery-open')
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.classList.remove('gallery-open')
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxOpen, close, direction, showNext, showPrevious])

  const handleTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
  }

  const handleTouchEnd = (event: TouchEvent) => {
    if (touchStartX.current === null || screenshots.length < 2) return
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 42) return

    if (direction === 'rtl') {
      if (delta > 0) showNext()
      else showPrevious()
    } else {
      if (delta > 0) showPrevious()
      else showNext()
    }
  }

  if (screenshots.length === 0) return null

  const currentScreenshot = screenshots[safeIndex]
  const previousIcon = direction === 'rtl' ? <ChevronRightIcon /> : <ChevronLeftIcon />
  const nextIcon = direction === 'rtl' ? <ChevronLeftIcon /> : <ChevronRightIcon />

  return (
    <>
      <div className="gallery-showcase">
        <div
          className="gallery-stage-wrap"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="gallery-stage dark-hero-frame">
            <button
              type="button"
              className="gallery-stage-trigger"
              onClick={() => setLightboxOpen(true)}
              aria-label={`${copy.openInGallery}: ${currentScreenshot.title}`}
            >
              <img
                src={currentScreenshot.src}
                alt={`${projectTitle} — ${currentScreenshot.title}`}
                loading="eager"
              />
            </button>

            {screenshots.length > 1 ? (
              <>
                <button
                  type="button"
                  className="gallery-stage-nav gallery-stage-prev"
                  onClick={showPrevious}
                  aria-label={copy.previousImage}
                >
                  {previousIcon}
                </button>
                <button
                  type="button"
                  className="gallery-stage-nav gallery-stage-next"
                  onClick={showNext}
                  aria-label={copy.nextImage}
                >
                  {nextIcon}
                </button>
              </>
            ) : null}

            <button
              type="button"
              className="gallery-fullscreen-btn"
              onClick={() => setLightboxOpen(true)}
              aria-label={copy.openInGallery}
            >
              <ExpandIcon />
              <span>{copy.viewImage}</span>
            </button>
          </div>

          <div className="gallery-caption-bar">
            <div className="gallery-caption-text">
              <div className="gallery-caption-head">
                <strong>{currentScreenshot.title}</strong>
                <span className="gallery-counter">
                  {safeIndex + 1} / {screenshots.length}
                </span>
              </div>
              <p>{currentScreenshot.description}</p>
            </div>

            {videoUrl ? (
              <a
                className="dark-btn gallery-video-btn"
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.watchDemoVideo}
              </a>
            ) : null}
          </div>
        </div>

        {screenshots.length > 1 ? (
          <div className="gallery-thumbs" role="tablist" aria-label={copy.galleryThumbnails}>
            {screenshots.map((screenshot, index) => (
              <button
                type="button"
                role="tab"
                key={screenshot.src}
                className={`gallery-thumb${index === safeIndex ? ' is-active' : ''}`}
                onClick={() => setSelectedIndex(index)}
                aria-selected={index === safeIndex}
                aria-label={`${screenshot.title} (${index + 1} / ${screenshots.length})`}
              >
                <img src={screenshot.src} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {lightboxOpen ? (
        <div
          className="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} — ${copy.imageGallery}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close()
          }}
        >
          <div className="project-lightbox-panel">
            <div className="project-lightbox-topbar">
              <div>
                <strong>{currentScreenshot.title}</strong>
                <span>{safeIndex + 1} / {screenshots.length}</span>
              </div>
              <button
                type="button"
                className="project-lightbox-close"
                onClick={close}
                aria-label={copy.closeGallery}
              >
                ×
              </button>
            </div>

            <div
              className="project-lightbox-stage"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {screenshots.length > 1 ? (
                <button
                  type="button"
                  className="project-lightbox-nav project-lightbox-prev"
                  onClick={showPrevious}
                  aria-label={copy.previousImage}
                >
                  {previousIcon}
                </button>
              ) : null}

              <img
                src={currentScreenshot.src}
                alt={`${projectTitle} — ${currentScreenshot.title}`}
              />

              {screenshots.length > 1 ? (
                <button
                  type="button"
                  className="project-lightbox-nav project-lightbox-next"
                  onClick={showNext}
                  aria-label={copy.nextImage}
                >
                  {nextIcon}
                </button>
              ) : null}
            </div>

            <div className="project-lightbox-caption">
              <strong>{currentScreenshot.title}</strong>
              <p>{currentScreenshot.description}</p>
            </div>

            {screenshots.length > 1 ? (
              <div className="project-lightbox-thumbs" aria-label={copy.galleryThumbnails}>
                {screenshots.map((screenshot, index) => (
                  <button
                    type="button"
                    key={screenshot.src}
                    className={index === safeIndex ? 'is-active' : ''}
                    onClick={() => setSelectedIndex(index)}
                    aria-label={`${copy.viewImage}: ${screenshot.title}`}
                    aria-current={index === safeIndex ? 'true' : undefined}
                  >
                    <img src={screenshot.src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  )
}
