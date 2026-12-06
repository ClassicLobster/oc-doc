import { useMemo, useState } from 'react'

const MARKERS = [4096, 32768, 128000, 1048576]

function fmtInt(n) {
  return n.toLocaleString('en-US')
}

// Binary units, matching the text (512 KiB per token, 2 GiB at 4k tokens).
function fmtBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  const units = ['KiB', 'MiB', 'GiB', 'TiB']
  let value = bytes
  let unit = 0
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024
    unit += 1
  }
  return `${value >= 100 ? value.toFixed(0) : value.toFixed(1)} ${units[unit]}`
}

function fmtLabel(n) {
  if (n >= 1048576) return '1M'
  if (n >= 1000) return `${Math.round(n / 1000)}k`
  return fmtInt(n)
}

export default function KVCacheCalculator() {
  const [layers, setLayers] = useState(32)
  const [kvHeads, setKvHeads] = useState(32)
  const [headDim, setHeadDim] = useState(128)
  const [bytesPerValue, setBytesPerValue] = useState(2)
  // Log-scale context slider: exponent 10 (2^10 = 1,024) to 20 (2^20 = 1,048,576).
  const [logN, setLogN] = useState(12)
  const [sequences, setSequences] = useState(1)
  const [gqa, setGqa] = useState(false)

  const calc = useMemo(() => {
    const safeL = Math.max(1, layers || 1)
    const safeH = Math.max(1, kvHeads || 1)
    // GQA toggle: each K/V head shared across 4 query heads, so the
    // effective KV-head count is H / 4 (at least 1).
    const effH = gqa ? Math.max(1, Math.floor(safeH / 4)) : safeH
    const n = 2 ** logN
    const safeSeq = Math.max(1, sequences || 1)
    const perToken = 2 * safeL * effH * headDim * bytesPerValue
    const perSequence = perToken * n
    const total = perSequence * safeSeq
    return { safeL, safeH, effH, n, safeSeq, perToken, perSequence, total }
  }, [layers, kvHeads, headDim, bytesPerValue, logN, sequences, gqa])

  const applyPreset = (b) => {
    setLayers(32)
    setKvHeads(32)
    setHeadDim(128)
    setBytesPerValue(b)
    setGqa(false)
  }

  // Growth bars are log-scaled over the 1k–1M token range: a 1M-token
  // cache is 256x a 4k one, so a linear bar would make the small
  // markers invisible.

  return (
    <div className="demo">
      <h3>KV-cache calculator — exact arithmetic, live</h3>
      <p>
        Every number below is exact arithmetic (2 &times; L &times; H
        &times; d&#8347; &times; b &times; n), not a measured result. The
        80&nbsp;GiB line in the note underneath is an illustrative
        threshold — a single high-end GPU&apos;s memory, roughly — not a
        claim about any particular card.
      </p>

      <label htmlFor="kv-layers">
        Layers (L): {calc.safeL}
      </label>
      <input
        id="kv-layers"
        type="range"
        min="1"
        max="128"
        step="1"
        value={calc.safeL}
        onChange={(e) => setLayers(parseInt(e.target.value, 10))}
      />
      <label htmlFor="kv-heads">
        KV heads (H): {calc.safeH}
        {gqa ? ` — GQA on: ${calc.effH} effective KV heads (H ÷ 4)` : ''}
      </label>
      <input
        id="kv-heads"
        type="range"
        min="1"
        max="128"
        step="1"
        value={calc.safeH}
        onChange={(e) => setKvHeads(parseInt(e.target.value, 10))}
      />
      <label htmlFor="kv-headdim">Head dimension (d&#8347;):</label>
      <select
        id="kv-headdim"
        value={headDim}
        onChange={(e) => setHeadDim(parseInt(e.target.value, 10))}
      >
        <option value="64">64</option>
        <option value="128">128</option>
        <option value="256">256</option>
      </select>
      <label htmlFor="kv-bytes">Bytes per value (b):</label>
      <select
        id="kv-bytes"
        value={bytesPerValue}
        onChange={(e) => setBytesPerValue(parseFloat(e.target.value))}
      >
        <option value="2">fp16 / bf16 — 2 bytes per value</option>
        <option value="1">INT8 — 1 byte per value</option>
        <option value="0.5">INT4 — 0.5 bytes per value</option>
      </select>
      <label htmlFor="kv-context">
        Context length (n): {fmtInt(calc.n)} tokens
      </label>
      <input
        id="kv-context"
        type="range"
        min="10"
        max="20"
        step="1"
        value={logN}
        onChange={(e) => setLogN(parseInt(e.target.value, 10))}
      />
      <label htmlFor="kv-sequences">
        Concurrent sequences: {calc.safeSeq}
      </label>
      <input
        id="kv-sequences"
        type="range"
        min="1"
        max="64"
        step="1"
        value={calc.safeSeq}
        onChange={(e) => setSequences(parseInt(e.target.value, 10))}
      />

      <p>
        <button type="button" className="secondary" onClick={() => applyPreset(2)}>
          Small illustrative model (bf16)
        </button>{' '}
        <button type="button" className="secondary" onClick={() => applyPreset(1)}>
          Same model, INT8 cache
        </button>{' '}
        <button
          type="button"
          className="secondary"
          onClick={() => setGqa((v) => !v)}
        >
          GQA: {gqa ? 'on (H ÷ 4)' : 'off — share each K/V head across 4 query heads'}
        </button>
      </p>

      <div className="stats">
        <div className="stat">
          <strong>{fmtBytes(calc.perToken)}</strong>
          per token (2 &times; {calc.safeL} &times; {calc.effH} &times;{' '}
          {headDim} &times; {bytesPerValue})
        </div>
        <div className="stat">
          <strong>{fmtBytes(calc.perSequence)}</strong>
          per sequence at {fmtInt(calc.n)} tokens
        </div>
        <div className="stat">
          <strong>{fmtBytes(calc.total)}</strong>
          total across {calc.safeSeq} sequence{calc.safeSeq === 1 ? '' : 's'}
        </div>
      </div>

      <p>
        <strong>How the cache grows with context length</strong> (same
        model, one sequence; bars are log-scaled)
      </p>
      {MARKERS.map((m) => {
        const bytes = calc.perToken * m
        // Log scale over the 1k–1M token range: 4k → 20%, 32k → 50%,
        // 128k → 70%, 1M → 100%.
        const pct = (Math.log2(m / 1024) / Math.log2(1048576 / 1024)) * 100
        return (
          <div className="bar-row" key={m}>
            <span>{fmtLabel(m)} tokens</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${pct.toFixed(1)}%` }} />
            </div>
            <span>{fmtBytes(bytes)}</span>
          </div>
        )
      })}

      <p className="result">
        {calc.total >= 80 * 1024 ** 3
          ? `At ${fmtBytes(calc.total)}, the cache alone exceeds 80 GiB — more than one (illustrative) high-end GPU's memory, before a single weight is loaded.`
          : `Each decode step must stream this ${fmtBytes(calc.total)} cache (plus the weights) through memory — that streaming, not arithmetic, is what caps tokens per second.`}
      </p>
    </div>
  )
}
