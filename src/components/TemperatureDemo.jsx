import { useMemo, useState } from 'react'
import { TEMPERATURE_LOGITS } from '../data/content.js'

function softmax(logits, temperature) {
  const scaled = logits.map((z) => z / temperature)
  const max = Math.max(...scaled)
  const exps = scaled.map((z) => Math.exp(z - max))
  const sum = exps.reduce((a, b) => a + b, 0)
  return exps.map((e) => e / sum)
}

export default function TemperatureDemo() {
  const [temperature, setTemperature] = useState(1.0)
  const probs = useMemo(
    () => softmax(TEMPERATURE_LOGITS.map((t) => t.logit), temperature),
    [temperature],
  )

  return (
    <div className="demo">
      <h3>Temperature slider — softmax, live</h3>
      <p>
        Fixed logits for the prompt &ldquo;The capital of France is&rdquo;.
        Temperature divides the logits before the softmax: low temperature
        sharpens the distribution, high temperature flattens it.
      </p>
      <label htmlFor="temp-slider">
        Temperature: {temperature.toFixed(2)}
      </label>
      <input
        id="temp-slider"
        type="range"
        min="0.1"
        max="2"
        step="0.05"
        value={temperature}
        onChange={(e) => setTemperature(parseFloat(e.target.value))}
      />
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        <span>0.1 — nearly deterministic</span>
        <span>1.0 — as trained</span>
        <span>2.0 — very random</span>
      </div>

      <div style={{ marginTop: 16 }}>
        {TEMPERATURE_LOGITS.map((t, i) => (
          <div className="bar-row" key={t.token}>
            <span><code>{t.token}</code> (logit {t.logit})</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${Math.round(probs[i] * 100)}%` }} />
            </div>
            <span>{(probs[i] * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>
      <p>
        At T = 0.1, &ldquo;Paris&rdquo; is nearly certain. At T = 2, it is
        still the favourite, but &ldquo;Lyon&rdquo; and &ldquo;Marseille&rdquo;
        get real chances — and so do the wrong answers. That trade-off is
        why creative writing uses higher temperatures and factual QA uses
        lower ones.
      </p>
    </div>
  )
}
