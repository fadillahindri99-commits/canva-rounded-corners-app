import { useMemo, useState } from 'react'
import { buildSVGString, svgToDataUrl, type Radii, normalizeRadii } from './utils/svg'

function NumberInput(props: {
  label: string
  value: number
  min?: number
  max?: number
  step?: number
  onChange: (v: number) => void
}) {
  const { label, value, min = 0, max = 1000, step = 1, onChange } = props
  return (
    <div className="field">
      <label className="field-label">{label}</label>
      <input
        type="number"
        className="field-input"
        value={isFinite(value) ? value : 0}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  )
}

export default function App() {
  const [width, setWidth] = useState(400)
  const [height, setHeight] = useState(280)

  const [linkRadii, setLinkRadii] = useState(true)
  const [radii, setRadii] = useState<Radii>({ tl: 24, tr: 24, br: 24, bl: 24 })

  const [fill, setFill] = useState('#5C7AEA')
  const [stroke, setStroke] = useState('#1E293B')
  const [strokeWidth, setStrokeWidth] = useState(0)

  const normalized = useMemo(() => normalizeRadii(width, height, radii), [width, height, radii])

  const svgString = useMemo(() => buildSVGString({ width, height, radii, fill, stroke, strokeWidth }), [width, height, radii, fill, stroke, strokeWidth])
  const dataUrl = useMemo(() => svgToDataUrl(svgString), [svgString])

  const onCornerChange = (corner: keyof Radii, value: number) => {
    if (linkRadii) {
      setRadii({ tl: value, tr: value, br: value, bl: value })
    } else {
      setRadii({ ...radii, [corner]: value })
    }
  }

  const downloadSVG = () => {
    const blob = new Blob([svgString], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'rounded-rect.svg'
    a.click()
    URL.revokeObjectURL(url)
  }

  const insertToCanva = async () => {
    // Placeholder: In Canva environment, use Canva Apps SDK to insert this SVG.
    // For local preview, we just alert the data URL.
    alert('Integrasi Canva SDK akan menyisipkan SVG ke kanvas. Saat ini preview lokal.\nData URL length: ' + dataUrl.length)
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>Custom Rounded Corners</h1>
        </div>

        <div className="sidebar-content">
          <section className="section">
            <h3 className="section-title">Dimensions</h3>
            <div className="fields-row">
              <NumberInput label="Width" value={width} min={1} max={4096} step={1} onChange={setWidth} />
              <NumberInput label="Height" value={height} min={1} max={4096} step={1} onChange={setHeight} />
            </div>
          </section>

          <section className="section">
            <h3 className="section-title">Corner Radius</h3>
            <label className="checkbox-field">
              <input type="checkbox" checked={linkRadii} onChange={(e) => setLinkRadii(e.target.checked)} />
              <span>Link all corners</span>
            </label>
            <div className="fields-grid">
              <NumberInput label="Top-Left" value={radii.tl} min={0} max={2000} step={1} onChange={(v) => onCornerChange('tl', v)} />
              <NumberInput label="Top-Right" value={radii.tr} min={0} max={2000} step={1} onChange={(v) => onCornerChange('tr', v)} />
              <NumberInput label="Bottom-Left" value={radii.bl} min={0} max={2000} step={1} onChange={(v) => onCornerChange('bl', v)} />
              <NumberInput label="Bottom-Right" value={radii.br} min={0} max={2000} step={1} onChange={(v) => onCornerChange('br', v)} />
            </div>
          </section>

          <section className="section">
            <h3 className="section-title">Colors</h3>
            <div className="field">
              <label className="field-label">Fill</label>
              <div className="color-input-wrapper">
                <input type="color" className="color-input" value={fill} onChange={(e) => setFill(e.target.value)} />
                <input type="text" className="color-text" value={fill} onChange={(e) => setFill(e.target.value)} />
              </div>
            </div>
            <div className="field">
              <label className="field-label">Stroke</label>
              <div className="color-input-wrapper">
                <input type="color" className="color-input" value={stroke} onChange={(e) => setStroke(e.target.value)} />
                <input type="text" className="color-text" value={stroke} onChange={(e) => setStroke(e.target.value)} />
              </div>
            </div>
            <NumberInput label="Stroke Width" value={strokeWidth} min={0} max={128} step={1} onChange={setStrokeWidth} />
          </section>

          <section className="section">
            <button className="primary-button" onClick={insertToCanva}>Add to design</button>
            <button className="secondary-button" onClick={downloadSVG}>Download SVG</button>
          </section>
        </div>
      </aside>

      <main className="main-content">
        <div className="preview-container">
          <div className="preview-wrapper">
            <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
              <path d={(() => {
                const { tl, tr, br, bl } = normalized
                const x0 = 0, y0 = 0
                const x1 = width, y1 = height
                const parts = [
                  `M ${x0 + tl} ${y0}`,
                  `L ${x1 - tr} ${y0}`,
                  tr > 0 ? `A ${tr} ${tr} 0 0 1 ${x1} ${y0 + tr}` : `L ${x1} ${y0}`,
                  `L ${x1} ${y1 - br}`,
                  br > 0 ? `A ${br} ${br} 0 0 1 ${x1 - br} ${y1}` : `L ${x1} ${y1}`,
                  `L ${x0 + bl} ${y1}`,
                  bl > 0 ? `A ${bl} ${bl} 0 0 1 ${x0} ${y1 - bl}` : `L ${x0} ${y1}`,
                  `L ${x0} ${y0 + tl}`,
                  tl > 0 ? `A ${tl} ${tl} 0 0 1 ${x0 + tl} ${y0}` : `L ${x0} ${y0}`,
                  'Z'
                ]
                return parts.join(' ')
              })()} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
            </svg>
          </div>
        </div>
      </main>
    </div>
  )
}
