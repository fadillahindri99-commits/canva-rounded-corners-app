export type Radii = { tl: number; tr: number; br: number; bl: number }

export function normalizeRadii(w: number, h: number, r: Radii): Radii {
  const tl = Math.max(0, r.tl)
  const tr = Math.max(0, r.tr)
  const br = Math.max(0, r.br)
  const bl = Math.max(0, r.bl)

  // Avoid NaN or zero dimension
  const width = Math.max(1, w)
  const height = Math.max(1, h)

  const ratios = [
    (tl + tr) > 0 ? width / (tl + tr) : 1,
    (bl + br) > 0 ? width / (bl + br) : 1,
    (tl + bl) > 0 ? height / (tl + bl) : 1,
    (tr + br) > 0 ? height / (tr + br) : 1,
  ]

  const scale = Math.min(1, ...ratios)

  return {
    tl: tl * scale,
    tr: tr * scale,
    br: br * scale,
    bl: bl * scale,
  }
}

export function roundedRectPath(w: number, h: number, r: Radii): string {
  const { tl, tr, br, bl } = normalizeRadii(w, h, r)
  const x0 = 0, y0 = 0
  const x1 = w, y1 = h

  // Path with absolute commands and arcs for each corner
  // Start at top-left corner after radius
  const d = [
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
  return d.join(' ')
}

export function buildSVGString(params: {
  width: number
  height: number
  radii: Radii
  fill: string
  stroke: string
  strokeWidth: number
}): string {
  const { width, height, radii, fill, stroke, strokeWidth } = params
  const d = roundedRectPath(width, height, radii)
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" />` +
    `</svg>`
  return svg
}

export function svgToDataUrl(svg: string): string {
  const encoded = encodeURIComponent(svg)
    .replace(/'/g, '%27')
    .replace(/\(/g, '%28')
    .replace(/\)/g, '%29')
  return `data:image/svg+xml;charset=UTF-8,${encoded}`
}
