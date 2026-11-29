import { useMemo, useState } from 'react'

// A transparent, teachable tokenizer: split on words, punctuation, and
// whitespace, then merge very short pieces the way a real BPE tokenizer
// would merge common pairs. This is a demo approximation, not a real
// BPE implementation — the UI says so.
function demoTokenize(text) {
  if (!text) return []
  const pieces = text.match(/[A-Za-z]+|[0-9]+|\s+|[^\sA-Za-z0-9]/g) || []
  const tokens = []
  for (const p of pieces) {
    if (/^\s+$/.test(p)) {
      // Whitespace attaches to the following token in most real tokenizers;
      // here we show it as its own token so nothing is hidden.
      tokens.push(p)
    } else if (p.length > 6 && /[A-Za-z]/.test(p)) {
      // Long words get split into two chunks, like subword tokenization.
      const mid = Math.ceil(p.length / 2)
      tokens.push(p.slice(0, mid), p.slice(mid))
    } else {
      tokens.push(p)
    }
  }
  return tokens
}

export default function TokenizerDemo() {
  const [text, setText] = useState('Hello, world! Large language models predict the next token.')
  const tokens = useMemo(() => demoTokenize(text), [text])
  const words = useMemo(() => (text.trim() ? text.trim().split(/\s+/).length : 0), [text])

  return (
    <div className="demo">
      <h3>Try it: type your own text</h3>
      <p>
        This is a simplified demo tokenizer, not a real BPE tokenizer. Real
        tokenizers learn merge rules from training data, but the shape is the
        same: text becomes a sequence of integer token IDs, and the model only
        ever sees those IDs.
      </p>
      <label htmlFor="tok-input">Your text</label>
      <textarea
        id="tok-input"
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="stats">
        <div className="stat"><strong>{tokens.length}</strong>tokens</div>
        <div className="stat"><strong>{text.length}</strong>characters</div>
        <div className="stat"><strong>{words}</strong>words</div>
        <div className="stat">
          <strong>{text.length ? (tokens.length / text.length).toFixed(2) : '—'}</strong>
          tokens / char
        </div>
      </div>
      <div className="chips" aria-label="Tokens">
        {tokens.map((t, i) => (
          <span className="chip" key={i}>
            {t === ' ' ? '␣' : t.replace(/\n/g, '↵')}
            <span className="count">#{i}</span>
          </span>
        ))}
      </div>
      <p>
        Rule of thumb: about 4 characters per token in English, so 100 tokens
        is roughly 75 words. That is why context windows are quoted in tokens,
        not words.
      </p>
    </div>
  )
}
