import { useState } from 'react'
import { EMBEDDING_NEIGHBOURS } from '../data/content.js'

export default function EmbeddingExplorer() {
  const words = Object.keys(EMBEDDING_NEIGHBOURS)
  const [word, setWord] = useState(words[0])
  const neighbours = EMBEDDING_NEIGHBOURS[word]

  return (
    <div className="demo">
      <h3>Embedding neighbours</h3>
      <p>
        Each token maps to a vector — a list of hundreds of numbers. Words
        that appear in similar contexts end up pointing in similar directions.
        Cosine similarity measures that angle: 1 means identical direction,
        0 means unrelated.
      </p>
      <label htmlFor="emb-select">Word</label>
      <select id="emb-select" value={word} onChange={(e) => setWord(e.target.value)}>
        {words.map((w) => (
          <option key={w} value={w}>{w}</option>
        ))}
      </select>

      <table style={{ marginTop: 16 }}>
        <thead>
          <tr><th>Neighbour</th><th>Cosine similarity</th><th></th></tr>
        </thead>
        <tbody>
          {neighbours.map((n) => (
            <tr key={n.word}>
              <td><code>{n.word}</code></td>
              <td>{n.cosine.toFixed(3)}</td>
              <td>
                <div className="bar-track" style={{ width: 120 }}>
                  <div className="bar-fill" style={{ width: `${Math.round(n.cosine * 100)}%` }} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Similarities are illustrative teaching values, not measured from a
        real model. The classic party trick is vector arithmetic:
        king − man + woman ≈ queen.
      </p>
    </div>
  )
}
