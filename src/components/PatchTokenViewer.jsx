import { useEffect, useMemo, useRef, useState } from 'react'

// PatchTokenViewer — exact arithmetic, live.
// The sample picture is drawn procedurally on a canvas (no network, no
// upload, no shipped image file): a small scene with a shop sign whose
// text is legible at full resolution and unreadable once downscaled —
// the visual version of the "small text" failure in the module.
// Every token count below is exact arithmetic from the stated inputs:
//   N_patches = (H / P) x (W / P),  tokens_video = frames x patches_per_frame.
// The context-window size in video-budget mode is an illustrative,
// user-set input, not a claim about any model.

const DISPLAY = 448

function fmt(n) {
  return n.toLocaleString('en-US')
}

// Draw the sample scene onto ctx at R x R pixels. All sizes scale with R,
// so the same scene drawn at a low R and then scaled up looks blocky and
// its small text becomes unreadable — exactly what downscaling does.
function drawScene(ctx, R) {
  const u = R / 224
  // Sky
  ctx.fillStyle = '#8ec3e8'
  ctx.fillRect(0, 0, R, R)
  // Sun
  ctx.fillStyle = '#ffd94d'
  ctx.beginPath()
  ctx.arc(R * 0.82, R * 0.16, R * 0.09, 0, Math.PI * 2)
  ctx.fill()
  // Hills / grass
  ctx.fillStyle = '#5da85f'
  ctx.fillRect(0, R * 0.68, R, R * 0.32)
  ctx.fillStyle = '#4c9950'
  ctx.beginPath()
  ctx.ellipse(R * 0.25, R * 0.72, R * 0.3, R * 0.08, 0, 0, Math.PI * 2)
  ctx.fill()
  // Road
  ctx.fillStyle = '#6b7280'
  ctx.fillRect(0, R * 0.86, R, R * 0.14)
  ctx.fillStyle = '#f8fafc'
  for (let i = 0; i < 6; i += 1) {
    ctx.fillRect(R * (0.04 + i * 0.17), R * 0.925, R * 0.08, R * 0.012)
  }
  // House: walls, roof, door, windows
  ctx.fillStyle = '#f3e3c2'
  ctx.fillRect(R * 0.12, R * 0.42, R * 0.34, R * 0.28)
  ctx.fillStyle = '#b45309'
  ctx.beginPath()
  ctx.moveTo(R * 0.09, R * 0.43)
  ctx.lineTo(R * 0.29, R * 0.28)
  ctx.lineTo(R * 0.49, R * 0.43)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#7c2d12'
  ctx.fillRect(R * 0.25, R * 0.55, R * 0.08, R * 0.15)
  ctx.fillStyle = '#bae6fd'
  ctx.fillRect(R * 0.15, R * 0.48, R * 0.07, R * 0.07)
  ctx.fillRect(R * 0.36, R * 0.48, R * 0.07, R * 0.07)
  // Tree
  ctx.fillStyle = '#92400e'
  ctx.fillRect(R * 0.6, R * 0.52, R * 0.03, R * 0.18)
  ctx.fillStyle = '#15803d'
  ctx.beginPath()
  ctx.arc(R * 0.615, R * 0.44, R * 0.09, 0, Math.PI * 2)
  ctx.fill()
  // Car on the road
  ctx.fillStyle = '#dc2626'
  ctx.fillRect(R * 0.62, R * 0.88, R * 0.2, R * 0.05)
  ctx.fillStyle = '#1e293b'
  ctx.beginPath()
  ctx.arc(R * 0.67, R * 0.93, R * 0.025, 0, Math.PI * 2)
  ctx.arc(R * 0.77, R * 0.93, R * 0.025, 0, Math.PI * 2)
  ctx.fill()
  // Shop sign with small text: legible at 224 px, gone at low resolution.
  ctx.fillStyle = '#1e293b'
  ctx.fillRect(R * 0.12, R * 0.3, R * 0.34, R * 0.09)
  ctx.fillStyle = '#fde68a'
  ctx.font = `bold ${Math.max(1, Math.round(R * 0.05))}px sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('BAKERY', R * 0.29, R * 0.335)
  ctx.font = `${Math.max(1, Math.round(R * 0.028))}px sans-serif`
  ctx.fillText('OPEN 12', R * 0.29, R * 0.372)
}

export default function PatchTokenViewer() {
  const [patchSize, setPatchSize] = useState(16)
  const [resolution, setResolution] = useState(224)
  const [mode, setMode] = useState('patches')
  const [seconds, setSeconds] = useState(10)
  const [fps, setFps] = useState(1)
  const [windowTokens, setWindowTokens] = useState(128000)
  const canvasRef = useRef(null)

  // Resolution steps are multiples of 32 and patch sizes divide 32, so
  // resolution / patchSize is always an exact integer — no rounding.
  const patchesPerSide = useMemo(
    () => resolution / patchSize,
    [resolution, patchSize],
  )
  const nPatches = useMemo(
    () => patchesPerSide * patchesPerSide,
    [patchesPerSide],
  )
  const frames = useMemo(() => seconds * fps, [seconds, fps])
  const videoTokens = useMemo(() => frames * nPatches, [frames, nPatches])
  const safeWindow = Math.max(1, windowTokens || 1)
  const sharePct = (videoTokens / safeWindow) * 100

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    // Draw the scene at the chosen (low) resolution, then scale it up
    // with smoothing off so downscaling shows as visible blockiness.
    const off = document.createElement('canvas')
    off.width = resolution
    off.height = resolution
    const offCtx = off.getContext('2d')
    drawScene(offCtx, resolution)
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(off, 0, 0, DISPLAY, DISPLAY)
    // Patch grid overlay, each cell labelled with its token index
    // (row-major: index = row * patchesPerSide + col).
    const cell = DISPLAY / patchesPerSide
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)'
    ctx.lineWidth = 1
    for (let i = 0; i <= patchesPerSide; i += 1) {
      ctx.beginPath()
      ctx.moveTo(i * cell, 0)
      ctx.lineTo(i * cell, DISPLAY)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, i * cell)
      ctx.lineTo(DISPLAY, i * cell)
      ctx.stroke()
    }
    if (cell >= 16) {
      const fontSize = Math.max(6, Math.min(14, cell * 0.3))
      ctx.font = `${fontSize}px monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      for (let row = 0; row < patchesPerSide; row += 1) {
        for (let col = 0; col < patchesPerSide; col += 1) {
          const idx = row * patchesPerSide + col
          const x = col * cell + cell / 2
          const y = row * cell + cell / 2
          ctx.fillStyle = 'rgba(0, 0, 0, 0.55)'
          ctx.fillText(String(idx), x + 1, y + 1)
          ctx.fillStyle = '#ffffff'
          ctx.fillText(String(idx), x, y)
        }
      }
    }
  }, [resolution, patchSize, patchesPerSide])

  return (
    <div className="demo">
      <h3>Patch token viewer — exact arithmetic, live</h3>
      <p>
        A built-in sample scene (drawn on a canvas — no upload, no network).
        Every count below is exact arithmetic from the inputs you set, not a
        measured result. The context-window size in video-budget mode is an
        illustrative input you can change, not a claim about any model.
      </p>
      <p>
        <button
          type="button"
          className={mode === 'patches' ? '' : 'secondary'}
          onClick={() => setMode('patches')}
        >
          Patch grid
        </button>{' '}
        <button
          type="button"
          className={mode === 'video' ? '' : 'secondary'}
          onClick={() => setMode('video')}
        >
          Video budget
        </button>
      </p>
      <label htmlFor="patch-size">Patch size P (pixels):</label>
      <select
        id="patch-size"
        value={patchSize}
        onChange={(e) => setPatchSize(parseInt(e.target.value, 10))}
      >
        <option value={8}>8 × 8 px</option>
        <option value={16}>16 × 16 px</option>
        <option value={32}>32 × 32 px</option>
      </select>
      <label htmlFor="patch-resolution">
        Image resolution: {resolution} × {resolution} px
      </label>
      <input
        id="patch-resolution"
        type="range"
        min="32"
        max="224"
        step="32"
        value={resolution}
        onChange={(e) => setResolution(parseInt(e.target.value, 10))}
      />
      <p>
        Drag the resolution down and watch the sign: at 224 px it reads
        &ldquo;BAKERY — OPEN 12&rdquo;; at 32 px it is a few blurred blocks.
        That is the &ldquo;small text&rdquo; failure — downscaling throws
        detail away before the model ever sees it.
      </p>
      <div style={{ maxWidth: '448px' }}>
        <canvas
          ref={canvasRef}
          width={DISPLAY}
          height={DISPLAY}
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </div>
      <p className="formula">
        <code>
          N_patches = (H / P) × (W / P) = ({resolution} / {patchSize}) × (
          {resolution} / {patchSize}) = {patchesPerSide} × {patchesPerSide} ={' '}
          {fmt(nPatches)} tokens
        </code>
      </p>
      <div className="stats">
        <div className="stat">
          <strong>{fmt(nPatches)}</strong>image tokens per frame
        </div>
        <div className="stat">
          <strong>
            {patchesPerSide} × {patchesPerSide}
          </strong>
          patches ({patchSize}px each)
        </div>
      </div>
      {mode === 'video' && (
        <>
          <p>
            <strong>Video budget: tokens = frames × patches_per_frame</strong>
          </p>
          <label htmlFor="video-seconds">Clip length: {seconds} seconds</label>
          <input
            id="video-seconds"
            type="range"
            min="1"
            max="60"
            step="1"
            value={seconds}
            onChange={(e) => setSeconds(parseInt(e.target.value, 10))}
          />
          <label htmlFor="video-fps">Frames per second: {fps}</label>
          <input
            id="video-fps"
            type="range"
            min="1"
            max="30"
            step="1"
            value={fps}
            onChange={(e) => setFps(parseInt(e.target.value, 10))}
          />
          <label htmlFor="video-window">
            Context window (illustrative — set it yourself):
          </label>
          <input
            id="video-window"
            type="number"
            min="1000"
            step="1000"
            value={windowTokens}
            onChange={(e) => setWindowTokens(parseInt(e.target.value, 10) || 1)}
          />
          <p>
            {seconds} s × {fps} fps = <strong>{fmt(frames)} frames</strong>, ×{' '}
            {fmt(nPatches)} patches per frame ={' '}
            <strong>{fmt(videoTokens)} tokens</strong> for the clip, before a
            single word of text.
          </p>
          <div className="bar-row">
            <span>Video tokens</span>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{ width: `${Math.min(100, sharePct)}%` }}
              />
            </div>
            <span>{sharePct.toFixed(1)}%</span>
          </div>
          <p>
            That is {sharePct.toFixed(1)}% of a {fmt(safeWindow)}-token
            context window (illustrative size, set above)
            {sharePct > 100
              ? ' — the clip alone exceeds the window.'
              : '.'}
          </p>
          <p>
            Illustrative example: the module&apos;s 10-second clip at 1 frame
            per second, 196 tokens per frame, is 10 × 196 = 1,960 tokens;
            at 30 frames per second it is 300 × 196 = 58,800 tokens. Set the
            sliders to 10 s and 30 fps above (with 16 px patches at 224 px
            resolution) to see that 58,800 live.
          </p>
        </>
      )}
    </div>
  )
}
