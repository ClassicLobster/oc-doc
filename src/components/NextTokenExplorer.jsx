import { useMemo, useState } from 'react'
import { NEXT_TOKEN_EXAMPLES } from '../data/content.js'

function sampleOne(candidates) {
  const r = Math.random()
  let acc = 0
  for (const c of candidates) {
    acc += c.p
    if (r <= acc) return c.token
  }
  return candidates[candidates.length - 1].token
}

export default function NextTokenExplorer() {
  const prompts = Object.keys(NEXT_TOKEN_EXAMPLES)
  const [prompt, setPrompt] = useState(prompts[0])
  const [samples, setSamples] = useState([])
  const candidates = NEXT_TOKEN_EXAMPLES[prompt]

  const counts = useMemo(() => {
    const m = {}
    for (const s of samples) m[s] = (m[s] || 0) + 1
    return m
  }, [samples])

  return (
    <div className="demo">
      <h3>Next-token distribution explorer</h3>
      <p>
        Pick a prompt. The bars are the model&apos;s probability distribution
        over the next token — illustrative values, but the shape is real:
        one token dominates, and the rest share a long tail.
      </p>
      <label htmlFor="prompt-select">Prompt</label>
      <select
        id="prompt-select"
        value={prompt}
        onChange={(e) => { setPrompt(e.target.value); setSamples([]) }}
      >
        {prompts.map((p) => (
          <option key={p} value={p}>{p} …</option>
        ))}
      </select>

      <div style={{ marginTop: 16 }}>
        {candidates.map((c) => (
          <div className="bar-row" key={c.token}>
            <span><code>{c.token.trim() || '(space)'}</code></span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${Math.round(c.p * 100)}%` }} />
            </div>
            <span>{(c.p * 100).toFixed(0)}%</span>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setSamples((s) => [...s, sampleOne(candidates)])}
      >
        Sample one token
      </button>
      <button
        type="button"
        className="secondary"
        onClick={() => setSamples([])}
        style={{ marginLeft: 8 }}
      >
        Reset
      </button>

      {samples.length > 0 && (
        <p>
          Sampled so far ({samples.length}):{' '}
          {Object.entries(counts).map(([tok, n]) => (
            <span key={tok}><code>{tok.trim()}</code> ×{n}{' '}</span>
          ))}
          — with enough samples the counts converge on the probabilities above.
        </p>
      )}
      <p>
        Generation is just this step, repeated: sample a token, append it to
        the context, and predict again. There is no separate &ldquo;planning&rdquo;
        step in a base model.
      </p>
    </div>
  )
}
