import type { CSSProperties } from 'react'
import type { ArchitectureDiagramData } from '../data/projectCatalog.ts'
import { useLanguage } from '../i18n/LanguageContext.tsx'

export function FlowDiagram({
  steps,
  diagram,
  tone,
}: {
  steps: string[]
  diagram?: ArchitectureDiagramData
  tone: string
}) {
  const { direction } = useLanguage()

  if (diagram && diagram.layers.length > 0) {
    return (
      <figure
        className="arch-diagram"
        style={{ '--flow-tone': tone } as CSSProperties}
        aria-label={diagram.summary}
      >
        <figcaption className="arch-diagram-summary">{diagram.summary}</figcaption>
        <div className="arch-layers">
          {diagram.layers.map((layer, layerIndex) => (
            <div className="arch-layer-group" key={layer.label}>
              <div className="arch-layer">
                <div className="arch-layer-head">
                  <span className="arch-layer-index">
                    {String(layerIndex + 1).padStart(2, '0')}
                  </span>
                  <span className="arch-layer-label">{layer.label}</span>
                </div>
                <div className="arch-nodes">
                  {layer.nodes.map((node) => (
                    <div className="arch-node" key={node.name}>
                      <div className="arch-node-head">
                        <strong dir="auto">{node.name}</strong>
                        {node.badge ? (
                          <span className="arch-node-badge">{node.badge}</span>
                        ) : null}
                      </div>
                      <p>{node.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
              {layerIndex < diagram.layers.length - 1 ? (
                <div className="arch-connector" aria-hidden="true">
                  <span className="arch-connector-line" />
                  <span className="arch-connector-arrow">↓</span>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </figure>
    )
  }

  return (
    <div className="flow" style={{ '--flow-tone': tone } as CSSProperties}>
      {steps.map((step, index) => (
        <div className="flow-step" key={step}>
          <span className="flow-node" dir="auto">{step}</span>
          {index < steps.length - 1 && (
            <span className="flow-arrow" aria-hidden="true">
              {direction === 'rtl' ? '←' : '→'}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}
