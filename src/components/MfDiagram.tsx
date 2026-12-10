/** Cross-section of an MF suspended ceiling, labelled. Pure SVG, no script. */
export default function MfDiagram() {
  const ink = "var(--color-stone)";
  const brass = "var(--color-brass)";
  const light = "var(--color-bone, #efe9df)";
  return (
    <figure className="mf-diagram">
      <svg viewBox="0 0 760 360" role="img" aria-labelledby="mfd-title mfd-desc" style={{ width: "100%", height: "auto", display: "block" }}>
        <title id="mfd-title">MF ceiling cross-section</title>
        <desc id="mfd-desc">The structure above, hangers fixed into it, primary channels hung from the hangers, secondary MF sections clipped below them, plasterboard screwed to the MF sections, and perimeter angle fixed to the wall at ceiling level.</desc>
        {/* structure */}
        <rect x="60" y="30" width="660" height="34" fill="none" stroke={ink} strokeWidth="2" />
        {Array.from({ length: 22 }).map((_, i) => <line key={i} x1={66 + i * 30} y1="62" x2={86 + i * 30} y2="32" stroke={ink} strokeWidth="1" opacity=".5" />)}
        {/* wall */}
        <rect x="30" y="30" width="30" height="300" fill="none" stroke={ink} strokeWidth="2" />
        {/* hangers */}
        {[180, 400, 620].map((x) => <line key={x} x1={x} y1="64" x2={x} y2="176" stroke={brass} strokeWidth="3" />)}
        {/* primary channel (shown along its length) */}
        <rect x="90" y="176" width="620" height="16" fill="none" stroke={brass} strokeWidth="3" />
        {/* secondary MF sections (cut across) */}
        {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${96 + i * 48} 196 h28 v14 h-28 z`} fill="none" stroke={light} strokeWidth="2.5" />)}
        {/* plasterboard */}
        <rect x="60" y="212" width="660" height="14" fill={light} opacity=".85" />
        {/* perimeter angle */}
        <path d="M60 196 h26 M60 196 v30" fill="none" stroke={brass} strokeWidth="3" />
        {/* labels */}
        <g fontFamily="var(--font-mono)" fontSize="13" fill={light}>
          <text x="90" y="22">1 · Structure (concrete, steel or joists)</text>
          <line x1="400" y1="110" x2="470" y2="110" stroke={ink} /><text x="476" y="114">2 · Hanger</text>
          <line x1="620" y1="184" x2="640" y2="140" stroke={ink} /><text x="560" y="134">3 · Primary channel</text>
          <line x1="230" y1="210" x2="230" y2="270" stroke={ink} /><text x="236" y="276">4 · MF ceiling section</text>
          <line x1="420" y1="226" x2="420" y2="300" stroke={ink} /><text x="426" y="306">5 · Plasterboard</text>
          <line x1="72" y1="200" x2="110" y2="330" stroke={ink} /><text x="116" y="334">6 · Perimeter angle</text>
        </g>
      </svg>
      <figcaption className="mono muted" style={{ marginTop: 12 }}>How an MF ceiling hangs from the structure. Not to scale.</figcaption>
    </figure>
  );
}
