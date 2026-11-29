import { useState } from 'react'
import { ATTENTION_EXAMPLES } from '../data/content.js'

export default function AttentionExplorer() {
  const sentences = Object.keys(ATTENTION_EXAMPLES)
  const [sentence, setSentence] = useState(sentences[0])
  const example = ATTENTION_EXAMPLES[sentence]

  return (
    <div className="demo">
      <h3>Attention weight explorer</h3>
      <p>
        When the model processes the word <code>{example.query}</code>, its
        query vector compares itself against every earlier token&apos;s key
        vector. The softmaxed scores are the attention weights — how much of
        each token&apos;s value vector gets mixed into the representation.
        Darker means more attention.
      </p>
      <label htmlFor="attn-select">Sentence</label>
      <select id="attn-select" value={sentence} onChange={(e) => setSentence(e.target.value)}>
        {sentences.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <div className="heat" aria-label="Attention weights">
        {example.weights.map((t) => (
          <span
            className="heat-word"
            key={`${t.token}-${t.w}`}
            style={{
              background: `rgba(37, 99, 235, ${0.08 + t.w * 0.9})`,
              color: t.w > 0.3 ? '#fff' : undefined,
            }}
          >
            {t.token}
            <small>{(t.w * 100).toFixed(0)}%</small>
          </span>
        ))}
      </div>

      <p>
        Notice how <code>it</code> attends most strongly to the noun it
        refers to — <em>animal</em>, <em>trophy</em>, or <em>book</em> — even
        though that noun is several tokens back. That is the whole point:
        attention lets any position pull information from any other position
        in one step, which is why transformers beat recurrent models on
        long-range dependencies.
      </p>
    </div>
  )
}
