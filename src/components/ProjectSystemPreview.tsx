import type { CSSProperties } from 'react'
import type { ProjectPreviewBlueprint } from '../data/projectCatalog.ts'

interface ProjectSystemPreviewProps {
  blueprint: ProjectPreviewBlueprint
  tone: string
  compact?: boolean
}

export function ProjectSystemPreview({
  blueprint,
  tone,
  compact = false,
}: ProjectSystemPreviewProps) {
  return (
    <div
      className={`sys-preview${compact ? ' sys-preview-compact' : ''}`}
      style={{ '--preview-tone': tone } as CSSProperties}
      aria-label={`${blueprint.title} — ${blueprint.subtitle}`}
    >
      <div className="sys-preview-header">
        <span className="sys-preview-eyebrow">{blueprint.eyebrow}</span>
        <strong className="sys-preview-title">{blueprint.title}</strong>
        <span className="sys-preview-subtitle">{blueprint.subtitle}</span>
      </div>

      <div className="sys-preview-layers">
        {blueprint.layers.map((layer) => (
          <div className="sys-preview-layer" key={layer.label}>
            <span className="sys-preview-layer-label">{layer.label}</span>
            <ul className="sys-preview-nodes">
              {layer.items.map((item) => (
                <li key={item} dir="auto">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {blueprint.footerMeta.length > 0 ? (
        <div className="sys-preview-footer">
          {blueprint.footerMeta.map((meta) => (
            <span key={meta} dir="auto">{meta}</span>
          ))}
        </div>
      ) : null}
    </div>
  )
}
