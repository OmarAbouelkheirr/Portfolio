import type { CSSProperties } from 'react'
import type { ArchDiagram } from '../data/architectureDiagrams.ts'

const NODE_MIN = 118
const GAP_WIDTH = 70

export function ArchitectureDiagram({
  diagram,
  tone,
  label,
}: {
  diagram: ArchDiagram
  tone: string
  label: string
}) {
  const { columns, rows, nodes, edges, groups = [] } = diagram
  const gridStyle = {
    '--arch-tone': tone,
    gridTemplateColumns: `repeat(${columns - 1}, minmax(${NODE_MIN}px, 1fr) ${GAP_WIDTH}px) minmax(${NODE_MIN}px, 1fr)`,
    gridTemplateRows: `repeat(${rows}, minmax(58px, auto))`,
    minWidth: columns * NODE_MIN + (columns - 1) * GAP_WIDTH,
  } as CSSProperties

  return (
    <figure className="arch" aria-label={label} dir="ltr">
      <div className="arch-scroll">
        <div className="arch-grid" style={gridStyle}>
          {groups.map((group) => (
            <div
              key={group.label}
              className="arch-group"
              style={{
                gridColumn: `${group.col * 2 - 1} / ${(group.colEnd ?? group.col) * 2}`,
                gridRow: `${group.row} / span ${group.rowSpan ?? 1}`,
              }}
            >
              <span className="arch-group-label">{group.label}</span>
            </div>
          ))}

          {edges.map((edge) => (
            <div
              key={`${edge.gap}-${edge.row}`}
              className={`arch-edge arch-edge-${edge.dir ?? 'right'}`}
              style={{ gridColumn: edge.gap * 2, gridRow: edge.row }}
            >
              {edge.label ? <span className="arch-edge-label">{edge.label}</span> : null}
              <span className="arch-edge-line" aria-hidden="true"></span>
            </div>
          ))}

          {nodes.map((node) => (
            <div
              key={node.id}
              className={`arch-node${node.highlight ? ' arch-node-highlight' : ''}`}
              style={{
                gridColumn: node.col * 2 - 1,
                gridRow: `${node.row} / span ${node.rowSpan ?? 1}`,
              }}
            >
              <strong>{node.label}</strong>
              {node.sub ? <span>{node.sub}</span> : null}
            </div>
          ))}
        </div>
      </div>
    </figure>
  )
}
