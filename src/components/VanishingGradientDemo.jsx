import { useMemo, useState } from 'react'

export default function VanishingGradientDemo() {
  const [gamma, setGamma] = useState(0.9)
  const [t, setT] = useState(50)

  const signal = useMemo(() => Math.pow(gamma, t), [gamma, t])
  const pct = signal * 100

  return (
    <div className="demo">
      <h3>Vanishing gradient — exact arithmetic, live</h3>
      <p>
        Every number below is exact arithmetic (&gamma; multiplied by itself
        t times), not a measured result. At each step backwards through an
        RNN, the training signal is multiplied by a factor &gamma; below 1 —
        so after t steps only &gamma;&#696; of it survives.
      </p>
      <label htmlFor="vg-gamma">
        Decay per step &gamma;: {gamma.toFixed(2)}
      </label>
      <input
        id="vg-gamma"
        type="range"
        min="0.50"
        max="0.99"
        step="0.01"
        value={gamma}
        onChange={(e) => setGamma(parseFloat(e.target.value))}
      />
      <label htmlFor="vg-steps">
        Steps t: {t}
      </label>
      <input
        id="vg-steps"
        type="range"
        min="1"
        max="100"
        step="1"
        value={t}
        onChange={(e) => setT(parseInt(e.target.value, 10))}
      />
      <p>
        Surviving signal &gamma;&#696; = {gamma.toFixed(2)}
        <sup>{t}</sup> ={' '}
        <strong>{signal.toFixed(4)}</strong> —{' '}
        <strong>{pct.toFixed(2)}%</strong> of the original signal.
      </p>
      <div className="bar-row">
        <span>RNN, {t} steps</span>
        <div className="bar-track">
          <div className="bar-fill" style={{ width: `${pct}%` }} />
        </div>
        <span>{pct.toFixed(2)}%</span>
      </div>
      <div className="bar-row">
        <span>Transformer, 1 step</span>
        <div className="bar-track">
          <div className="bar-fill" style={{ width: '100%' }} />
        </div>
        <span>100.00%</span>
      </div>
      <p>
        The transformer comparison is fixed at the same t: its path length
        between any two positions is 1 step, so the signal is 1.0 — nothing
        is lost to the journey, however far apart the two words are.
      </p>
      <p>
        Note: a real LSTM&apos;s gates make its effective &gamma; closer to 1
        than a plain RNN&apos;s, which is why LSTMs helped without solving
        the problem — the signal still has to survive the journey step by
        step.
      </p>
    </div>
  )
}
