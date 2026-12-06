import { useEffect, useMemo, useRef, useState } from 'react'

const TOKENS = [
  'The', 'cat', 'sat', 'on', 'the', 'mat',
  'and', 'watched', 'the', 'birds', 'fly', 'home',
]
const ALPHA = 0.01

// Deterministic PRNG (mulberry32) so each run is reproducible from its seed.
function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Route every token through the router, exactly as the module defines it:
// logits = log(appeal) + noise, softmax over experts, top-k run, and
// L_aux = α · N · Σ f_i · P_i computed from the actual routing.
// With the load-balancing loss on, every expert is equally appealing, so
// routing spreads evenly. With it off, a few experts are far more
// appealing than the rest (illustrative appeal, drawn as rand()^5, so a
// couple of experts dominate) and the router collapses onto them.
function routeTokens({ experts, k, balanced, seed }) {
  const rand = mulberry32(seed)
  const appeal = Array.from({ length: experts }, () =>
    balanced ? 1 : Math.pow(rand(), 5) + 0.01,
  )
  const counts = new Array(experts).fill(0)
  const pSum = new Array(experts).fill(0)
  const perToken = TOKENS.map(() => {
    const logits = appeal.map((a) => Math.log(a) + (rand() - 0.5) * 2)
    const maxLogit = Math.max(...logits)
    const exps = logits.map((l) => Math.exp(l - maxLogit))
    const denom = exps.reduce((s, e) => s + e, 0)
    const probs = exps.map((e) => e / denom)
    probs.forEach((p, i) => {
      pSum[i] += p
    })
    const ranked = probs
      .map((p, i) => ({ i, p }))
      .sort((a, b) => b.p - a.p)
      .slice(0, k)
    const wSum = ranked.reduce((s, r) => s + r.p, 0)
    ranked.forEach((r) => {
      counts[r.i] += 1
    })
    return {
      chosen: ranked.map((r) => ({ expert: r.i, weight: r.p / wSum })),
      probs,
    }
  })
  const totalAssignments = TOKENS.length * k
  const f = counts.map((c) => c / totalAssignments)
  const pAvg = pSum.map((s) => s / TOKENS.length)
  const sumFP = f.reduce((s, fi, i) => s + fi * pAvg[i], 0)
  const lAux = ALPHA * experts * sumFP
  return { perToken, counts, lAux, sumFP }
}

// Stats for a prefix of the routed tokens (so the bars and the loss follow
// the animation). f_i and P_i are computed over the prefix exactly as in
// routeTokens; with zero tokens routed the loss is undefined, so report 0.
function statsForPrefix(perToken, routed, experts, k) {
  const shown = perToken.slice(0, routed)
  const counts = new Array(experts).fill(0)
  const pSum = new Array(experts).fill(0)
  shown.forEach((t) => {
    t.chosen.forEach((c) => {
      counts[c.expert] += 1
    })
    t.probs.forEach((p, i) => {
      pSum[i] += p
    })
  })
  if (shown.length === 0) return { counts, sumFP: 0, lAux: 0 }
  const totalAssignments = shown.length * k
  const f = counts.map((c) => c / totalAssignments)
  const pAvg = pSum.map((s) => s / shown.length)
  const sumFP = f.reduce((s, fi, i) => s + fi * pAvg[i], 0)
  return { counts, sumFP, lAux: ALPHA * experts * sumFP }
}

const PRESETS = {
  mixtral: {
    label: 'Mixtral 8x7B',
    experts: 8,
    k: 2,
    totalB: 47,
    activeB: 13,
    note: 'Verified figures: 8 experts per layer, top-2, ~47B total parameters, ~13B active per token.',
  },
  qwen4: {
    label: 'Qwen4-35B-A3B',
    experts: 16,
    k: 4,
    totalB: 35,
    activeB: 3.8,
    note: 'Verified figures: 256 routed experts, top-8, + 1 shared expert, ~35B total, ~3.8B active. The demo below is scaled down to 16 experts — the real model routes 8 of 256.',
  },
}

export default function MoeRouterDemo() {
  const [experts, setExperts] = useState(8)
  const [k, setK] = useState(2)
  const [balanced, setBalanced] = useState(true)
  const [preset, setPreset] = useState('mixtral')
  const [seed, setSeed] = useState(1)
  const [routed, setRouted] = useState(TOKENS.length)
  const timer = useRef(null)

  const safeK = Math.min(k, experts)

  const routing = useMemo(
    () => routeTokens({ experts, k: safeK, balanced, seed }),
    [experts, safeK, balanced, seed],
  )

  // Animate: route the tokens one at a time, left to right.
  useEffect(() => {
    return () => {
      if (timer.current) clearInterval(timer.current)
    }
  }, [])

  const runRouting = () => {
    if (timer.current) clearInterval(timer.current)
    setSeed((s) => s + 1)
    setRouted(0)
    timer.current = setInterval(() => {
      setRouted((r) => {
        if (r + 1 >= TOKENS.length) {
          clearInterval(timer.current)
          timer.current = null
          return TOKENS.length
        }
        return r + 1
      })
    }, 150)
  }

  const applyPreset = (name) => {
    const p = PRESETS[name]
    setPreset(name)
    setExperts(p.experts)
    setK(p.k)
  }

  const chooseCustom = (nextExperts, nextK) => {
    setPreset('custom')
    if (nextExperts !== undefined) setExperts(nextExperts)
    if (nextK !== undefined) setK(nextK)
  }

  // Total vs active readout. Presets show the verified figures; custom
  // settings use illustrative arithmetic: each expert 0.5B parameters and
  // 1B of always-on parameters (attention + shared expert), labelled as
  // illustrative. Active share is exact arithmetic from the two numbers.
  const readout = useMemo(() => {
    if (preset !== 'custom') {
      const p = PRESETS[preset]
      return {
        totalB: p.totalB,
        activeB: p.activeB,
        share: (p.activeB / p.totalB) * 100,
        illustrative: false,
        note: p.note,
      }
    }
    const totalB = experts * 0.5 + 1
    const activeB = safeK * 0.5 + 1
    return {
      totalB,
      activeB,
      share: (activeB / totalB) * 100,
      illustrative: true,
      note: 'Illustrative arithmetic: each expert 0.5B parameters, plus 1B of always-on parameters (attention + shared expert). Real models differ.',
    }
  }, [preset, experts, safeK])

  const shownStats = useMemo(
    () => statsForPrefix(routing.perToken, routed, experts, safeK),
    [routing, routed, experts, safeK],
  )
  const shownMax = Math.max(...shownStats.counts, 1)
  const busiest = Math.max(...shownStats.counts)
  const busiestShare =
    routed === 0 ? 0 : (busiest / (routed * safeK)) * 100
  const idle = shownStats.counts.filter((c) => c === 0).length

  return (
    <div className="demo">
      <h3>MoE routing visualiser — capacity is total, cost is active</h3>
      <p>
        A 12-token sentence is routed through one MoE layer. Each token is
        sent to its top-k experts; the bar chart shows how many tokens each
        expert received. The router weights and the load-balancing loss are
        computed from the actual routing shown, using L_aux = α · N ·
        Σ f_i · P_i with α = 0.01. The expert &ldquo;appeal&rdquo; that
        drives the collapse is illustrative — the loss arithmetic is exact.
      </p>

      <div className="chips">
        <button
          type="button"
          className="chip"
          onClick={() => applyPreset('mixtral')}
        >
          Mixtral 8x7B
        </button>
        <button
          type="button"
          className="chip"
          onClick={() => applyPreset('qwen4')}
        >
          Qwen4-35B-A3B
        </button>
        <button type="button" className="chip" onClick={() => setPreset('custom')}>
          Custom
        </button>
      </div>

      <label htmlFor="moe-experts">
        Experts per layer (N): {experts}
      </label>
      <input
        id="moe-experts"
        type="range"
        min="4"
        max="16"
        step="1"
        value={experts}
        onChange={(e) => chooseCustom(parseInt(e.target.value, 10))}
      />
      <label htmlFor="moe-k">
        Experts per token (k): {safeK}
      </label>
      <input
        id="moe-k"
        type="range"
        min="1"
        max="4"
        step="1"
        value={safeK}
        onChange={(e) => chooseCustom(undefined, parseInt(e.target.value, 10))}
      />
      <p>
        <label htmlFor="moe-balance">
          <input
            id="moe-balance"
            type="checkbox"
            checked={balanced}
            onChange={(e) => setBalanced(e.target.checked)}
          />{' '}
          Load-balancing loss on (L_aux = α · N · Σ f_i · P_i)
        </label>
      </p>
      <p>
        <button type="button" onClick={runRouting}>
          Route tokens
        </button>
      </p>

      <div className="heat">
        {TOKENS.map((token, t) => {
          const assignment = routing.perToken[t]
          const shown = t < routed
          return (
            <span key={t} className="heat-word">
              {token}
              <small>
                {shown
                  ? assignment.chosen
                      .map((a) => `E${a.expert + 1} ${a.weight.toFixed(2)}`)
                      .join(' · ')
                  : '…'}
              </small>
            </span>
          )
        })}
      </div>

      <div>
        {shownStats.counts.map((count, i) => (
          <div key={i} className="bar-row">
            <span>Expert {i + 1}</span>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{ width: `${(count / shownMax) * 100}%` }}
              />
            </div>
            <span>
              {count} token{count === 1 ? '' : 's'}
            </span>
          </div>
        ))}
      </div>

      <p className="result">
        {balanced
          ? `Balanced: the busiest expert handles ${busiest} of ${routed * safeK} assignments (${busiestShare.toFixed(0)}%), and ${idle} expert${idle === 1 ? ' is' : 's are'} idle.`
          : `Collapsed: the busiest expert handles ${busiest} of ${routed * safeK} assignments (${busiestShare.toFixed(0)}%), and ${idle} expert${idle === 1 ? ' is' : 's are'} idle — capacity paid for and never used.`}
      </p>
      <p className="explain">
        Load-balancing loss for this routing: L_aux = 0.01 × {experts} ×{' '}
        {shownStats.sumFP.toFixed(3)} = <strong>{shownStats.lAux.toFixed(4)}</strong>.
        Perfectly uniform routing gives L_aux = α = 0.01; fully collapsed
        routing gives L_aux = α × N = {(ALPHA * experts).toFixed(2)}.
      </p>

      <div className="stats">
        <div className="stat">
          <strong>{readout.totalB}B</strong>
          total parameters{readout.illustrative ? ' (illustrative)' : ''}
        </div>
        <div className="stat">
          <strong>{readout.activeB}B</strong>
          active per token{readout.illustrative ? ' (illustrative)' : ''}
        </div>
        <div className="stat">
          <strong>{readout.share.toFixed(1)}%</strong>
          of the model does the work per token
        </div>
      </div>
      <p className="explain">{readout.note}</p>
    </div>
  )
}
