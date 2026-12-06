import { useMemo, useState } from 'react'

// Fixed run size for the mix panel: 1 trillion tokens. D_i = w_i * D,
// so a source at w% contributes w * 10B tokens. Exact arithmetic.
const TOTAL_TOKENS = 1_000_000_000_000

const PRESETS = {
  identical: {
    label: 'Identical text',
    a: 'The city council voted on Tuesday to approve funding for a new library branch in the north of the city. The project will cost twelve million dollars and construction is expected to begin in the spring.',
    b: 'The city council voted on Tuesday to approve funding for a new library branch in the north of the city. The project will cost twelve million dollars and construction is expected to begin in the spring.',
  },
  headline: {
    label: 'Same article, different headline',
    a: 'Scientists discover a new species of frog in the Amazon rainforest. The tiny frog, no bigger than a thumbnail, was found during a survey of a remote valley in the Amazon rainforest. Researchers say the discovery shows how much wildlife remains unknown in the region, and that the valley may hold several more species that have never been described. The frog lives in leaf litter on the forest floor, where its mottled brown skin makes it almost invisible to predators. Samples were sent to a laboratory for DNA testing, which confirmed that the frog belongs to a lineage not seen before. Conservationists hope the find will support protection for the valley, which faces pressure from logging and road building in the surrounding area.',
    b: 'Tiny new frog species found in remote Amazon valley. The tiny frog, no bigger than a thumbnail, was found during a survey of a remote valley in the Amazon rainforest. Researchers say the discovery shows how much wildlife remains unknown in the region, and that the valley may hold several more species that have never been described. The frog lives in leaf litter on the forest floor, where its mottled brown skin makes it almost invisible to predators. Samples were sent to a laboratory for DNA testing, which confirmed that the frog belongs to a lineage not seen before. Conservationists hope the find will support protection for the valley, which faces pressure from logging and road building in the surrounding area.',
  },
  reports: {
    label: 'Two news reports of the same event',
    a: 'The city council voted on Tuesday to approve funding for a new library branch in the north of the city. The project will cost twelve million dollars and construction is expected to begin in the spring. Councillors said the branch will include study rooms, a children\u2019s area, and space for community events.',
    b: 'Councillors approved a twelve million dollar plan on Tuesday for a new library branch in the north of the city. Construction is expected to begin in the spring, officials said, and the new branch will offer study spaces, a children\u2019s section, and rooms for local groups to meet.',
  },
}

const MIX_SOURCES = [
  {
    key: 'web',
    label: 'General web',
    note: 'Raising it broadens general coverage and everyday language.',
  },
  {
    key: 'code',
    label: 'Code',
    note: 'Raising it strengthens code — and, surprisingly, step-by-step reasoning too.',
  },
  {
    key: 'books',
    label: 'Books',
    note: 'Raising it strengthens long-form prose and sustained knowledge.',
  },
  {
    key: 'math',
    label: 'Math & papers',
    note: 'Raising it strengthens quantitative reasoning — and weakens casual conversation.',
  },
]

function tokenize(text) {
  return text.toLowerCase().match(/[a-z0-9]+(?:'[a-z0-9]+)?/g) || []
}

function shingleSet(words, n) {
  const set = new Set()
  for (let i = 0; i + n <= words.length; i++) {
    set.add(words.slice(i, i + n).join(' '))
  }
  return set
}

// Word spans (with character offsets) in the original text, for highlighting.
function wordSpans(text) {
  const spans = []
  const re = /[A-Za-z0-9]+(?:['\u2019][A-Za-z0-9]+)?/g
  let m
  while ((m = re.exec(text)) !== null) {
    spans.push({ start: m.index, end: m.index + m[0].length, word: m[0] })
  }
  return spans
}

// Indices of words covered by at least one shared shingle.
function coveredIndices(words, n, shared) {
  const covered = new Set()
  for (let i = 0; i + n <= words.length; i++) {
    if (shared.has(words.slice(i, i + n).join(' '))) {
      for (let j = i; j < i + n; j++) covered.add(j)
    }
  }
  return covered
}

function HighlightedText({ text, words, n, shared }) {
  const spans = wordSpans(text)
  const covered = coveredIndices(words, n, shared)
  const out = []
  let pos = 0
  spans.forEach((s, idx) => {
    if (s.start > pos) out.push(text.slice(pos, s.start))
    const isShared = covered.has(idx)
    out.push(
      isShared ? (
        <mark
          key={idx}
          style={{ background: 'var(--accent-soft)', borderRadius: 4, padding: '0 2px' }}
        >
          {s.word}
        </mark>
      ) : (
        <span key={idx}>{s.word}</span>
      ),
    )
    pos = s.end
  })
  if (pos < text.length) out.push(text.slice(pos))
  return <p>{out}</p>
}

function fmtTokens(n) {
  return `${(n / 1e9).toLocaleString('en-US')}B tokens`
}

export default function DedupExplorer() {
  const [textA, setTextA] = useState(PRESETS.headline.a)
  const [textB, setTextB] = useState(PRESETS.headline.b)
  const [shingleSize, setShingleSize] = useState(5)
  const [mix, setMix] = useState({ web: 50, code: 25, books: 15, math: 10 })

  const sim = useMemo(() => {
    const wordsA = tokenize(textA)
    const wordsB = tokenize(textB)
    const setA = shingleSet(wordsA, shingleSize)
    const setB = shingleSet(wordsB, shingleSize)
    let inter = 0
    setA.forEach((s) => {
      if (setB.has(s)) inter++
    })
    const union = setA.size + setB.size - inter
    const jaccard = union === 0 ? 1 : inter / union
    const shared = new Set()
    setA.forEach((s) => {
      if (setB.has(s)) shared.add(s)
    })
    return { wordsA, wordsB, setA, setB, inter, union, jaccard, shared }
  }, [textA, textB, shingleSize])

  const loadPreset = (key) => {
    setTextA(PRESETS[key].a)
    setTextB(PRESETS[key].b)
  }

  const setWeight = (key, value) => {
    // Rescale the other weights proportionally so the mix always sums
    // to 100%, using largest-remainder rounding so the total is exact.
    const v = Math.max(0, Math.min(100, value))
    const rest = 100 - v
    const others = MIX_SOURCES.map((s) => s.key).filter((k) => k !== key)
    const otherTotal = others.reduce((sum, k) => sum + mix[k], 0)
    const next = { ...mix, [key]: v }
    if (otherTotal === 0) {
      const base = Math.floor(rest / others.length)
      const leftover = rest - base * others.length
      others.forEach((k, i) => {
        next[k] = base + (i < leftover ? 1 : 0)
      })
    } else {
      const exact = others.map((k) => (mix[k] / otherTotal) * rest)
      const floors = exact.map((e) => Math.floor(e))
      const leftover = rest - floors.reduce((a, b) => a + b, 0)
      const order = exact
        .map((e, i) => i)
        .sort((a, b) => exact[b] - floors[b] - (exact[a] - floors[a]))
      order.slice(0, leftover).forEach((i) => {
        floors[i] += 1
      })
      others.forEach((k, i) => {
        next[k] = floors[i]
      })
    }
    setMix(next)
  }

  const verdict =
    sim.jaccard >= 0.999
      ? 'Identical — one copy would be dropped.'
      : sim.jaccard >= 0.8
        ? 'Near-duplicate — above the 0.8 threshold, one copy would be dropped.'
        : 'Below the 0.8 threshold — both copies survive.'

  return (
    <div className="demo">
      <h3>Dedup explorer — exact Jaccard similarity, live</h3>
      <p>
        Paste or type two short documents. The component splits each into{' '}
        {shingleSize}-word shingles, computes the exact Jaccard similarity
        J(A, B) = |A ∩ B| / |A ∪ B| for the text you entered, and highlights
        the words covered by shingles both documents share. At web scale
        nobody computes this exactly — MinHash estimates the same number
        from a few smallest hash values — but on short text the exact value
        is cheap, and this is the number MinHash is estimating.
      </p>

      <p>
        <strong>Presets</strong>
      </p>
      {Object.entries(PRESETS).map(([key, p]) => (
        <button
          key={key}
          type="button"
          className="secondary"
          onClick={() => loadPreset(key)}
        >
          {p.label}
        </button>
      ))}

      <label htmlFor="dedup-shingle">
        Shingle size: {shingleSize} words
      </label>
      <input
        id="dedup-shingle"
        type="range"
        min="3"
        max="8"
        step="1"
        value={shingleSize}
        onChange={(e) => setShingleSize(parseInt(e.target.value, 10))}
      />

      <label htmlFor="dedup-a">Document A</label>
      <textarea
        id="dedup-a"
        rows="6"
        value={textA}
        onChange={(e) => setTextA(e.target.value)}
      />
      <label htmlFor="dedup-b">Document B</label>
      <textarea
        id="dedup-b"
        rows="6"
        value={textB}
        onChange={(e) => setTextB(e.target.value)}
      />

      <div className="stats">
        <div className="stat">
          <strong>{sim.setA.size}</strong> distinct {shingleSize}-word shingles in A
        </div>
        <div className="stat">
          <strong>{sim.setB.size}</strong> distinct {shingleSize}-word shingles in B
        </div>
        <div className="stat">
          <strong>{sim.inter}</strong> shared shingles (|A ∩ B|)
        </div>
        <div className="stat">
          <strong>{sim.union}</strong> distinct shingles in total (|A ∪ B|)
        </div>
        <div className="stat">
          <strong>J = {sim.jaccard.toFixed(2)}</strong> ({sim.inter} / {sim.union})
        </div>
      </div>

      <div className="bar-row">
        <span>Jaccard similarity</span>
        <div
          className="bar-track"
          style={{ position: 'relative' }}
          role="img"
          aria-label={`Jaccard similarity ${sim.jaccard.toFixed(2)}, threshold 0.8`}
        >
          <div
            className="bar-fill"
            style={{ width: `${Math.min(100, sim.jaccard * 100)}%` }}
          />
          <div
            style={{
              position: 'absolute',
              left: '80%',
              top: 0,
              bottom: 0,
              width: 2,
              background: 'var(--bad)',
            }}
          />
        </div>
        <span>{sim.jaccard.toFixed(2)} / 0.80</span>
      </div>
      <p>
        The red line marks the 0.8 near-duplicate threshold. {verdict}
      </p>

      <p>
        <strong>Shared shingles, highlighted in both texts</strong>
      </p>
      <HighlightedText text={textA} words={sim.wordsA} n={shingleSize} shared={sim.shared} />
      <HighlightedText text={textB} words={sim.wordsB} n={shingleSize} shared={sim.shared} />

      <p>
        <strong>Mix bar — what the weights mean in tokens</strong>
      </p>
      <p>
        A fixed 1-trillion-token run. Move a slider and the other weights
        rescale so the mix always sums to 100% — the token counts below are
        exact arithmetic, Dᵢ = wᵢ · D. The notes are the module&apos;s
        qualitative claims about what each source strengthens, not measured
        results.
      </p>
      {MIX_SOURCES.map((s) => (
        <div key={s.key}>
          <label htmlFor={`dedup-mix-${s.key}`}>
            {s.label}: {mix[s.key]}% — {fmtTokens((mix[s.key] / 100) * TOTAL_TOKENS)}
          </label>
          <input
            id={`dedup-mix-${s.key}`}
            type="range"
            min="0"
            max="100"
            step="1"
            value={mix[s.key]}
            onChange={(e) => setWeight(s.key, parseInt(e.target.value, 10))}
          />
          <div className="bar-row">
            <span>{s.label}</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${mix[s.key]}%` }} />
            </div>
            <span>{mix[s.key]}%</span>
          </div>
          <p>{s.note}</p>
        </div>
      ))}
    </div>
  )
}
