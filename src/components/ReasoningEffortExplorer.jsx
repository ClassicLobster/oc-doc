import { useMemo, useState } from 'react'

// Binomial coefficient C(n, k), exact integer arithmetic for small n.
function binom(n, k) {
  let result = 1
  for (let i = 0; i < k; i++) {
    result = (result * (n - i)) / (i + 1)
  }
  return result
}

// P(majority right) = sum over k > N/2 of C(N, k) * p^k * (1 - p)^(N-k).
// Exact arithmetic from the formula in Module 9, under the module's
// stated assumption that chains are independent with per-chain
// probability p. Real chains are not independent, so every accuracy
// below is illustrative, not a measured result.
function majorityProb(n, p) {
  let total = 0
  for (let k = Math.floor(n / 2) + 1; k <= n; k++) {
    total += binom(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k)
  }
  return total
}

const CHAIN_COUNTS = [1, 3, 5]
const P_PRESETS = [0.55, 0.7, 0.85]

export default function ReasoningEffortExplorer() {
  const [p, setP] = useState(0.7)
  const [n, setN] = useState(5)
  const [tokensPerChain, setTokensPerChain] = useState(150)

  const rows = useMemo(
    () =>
      CHAIN_COUNTS.map((count) => {
        const accuracy = majorityProb(count, p)
        return {
          n: count,
          accuracy,
          gain: accuracy - p,
          tokens: count * tokensPerChain,
        }
      }),
    [p, tokensPerChain],
  )

  const selected = rows.find((row) => row.n === n)

  return (
    <div className="demo">
      <h3>Reasoning-effort trade-off explorer — illustrative, computed live</h3>
      <p>
        No real model calls. Every accuracy below is computed from the
        self-consistency formula in this module, assuming each chain is
        right with probability p, independently of the others. That
        independence assumption is labelled illustrative in the text above
        because real chains share the same misunderstanding of a question.
        The token bill is exact arithmetic: N chains &times; tokens per
        chain.
      </p>

      <p>
        <strong>Per-chain accuracy p (illustrative preset):</strong>
      </p>
      <div className="chips">
        {P_PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            className="secondary"
            onClick={() => setP(preset)}
          >
            p = {preset}
            {preset === p ? ' ✓' : ''}
          </button>
        ))}
      </div>
      <p>
        One chain is right with probability p ={' '}
        <strong>{p.toFixed(2)}</strong>. Voting helps most in the middle:
        at p = 0.55 a single chain is barely better than chance, and at
        p = 0.85 it is already nearly always right, so the vote has little
        left to add.
      </p>

      <label htmlFor="reasoning-chains">
        Sampled chains N: {n}
      </label>
      <input
        id="reasoning-chains"
        type="range"
        min="1"
        max="5"
        step="2"
        value={n}
        onChange={(e) => setN(parseInt(e.target.value, 10))}
      />
      <p>
        N = 1 is a single chain of thought; N = 3 and N = 5 are
        self-consistency votes over that many sampled chains.
      </p>

      <label htmlFor="reasoning-tokens">
        Tokens per chain: {tokensPerChain}
      </label>
      <input
        id="reasoning-tokens"
        type="range"
        min="50"
        max="500"
        step="50"
        value={tokensPerChain}
        onChange={(e) => setTokensPerChain(parseInt(e.target.value, 10))}
      />
      <p>
        Longer reasoning (higher effort) means more tokens per chain; the
        bill below is N &times; {tokensPerChain} tokens.
      </p>

      <div className="stats">
        <div className="stat">
          <strong>{(selected.accuracy * 100).toFixed(1)}%</strong>
          majority accuracy (illustrative) at N = {n}, p = {p.toFixed(2)}
        </div>
        <div className="stat">
          <strong>+{(selected.gain * 100).toFixed(1)} pts</strong>
          gain over one chain ({(p * 100).toFixed(0)}%)
        </div>
        <div className="stat">
          <strong>{selected.tokens.toLocaleString('en-US')} tokens</strong>
          total bill — {n}&times; the single-chain bill
        </div>
      </div>

      <p>
        <strong>Accuracy vs cost, for each N:</strong>
      </p>
      {rows.map((row) => (
        <div className="bar-row" key={row.n}>
          <span>
            N = {row.n} · {(row.accuracy * 100).toFixed(1)}%
          </span>
          <div className="bar-track">
            <div
              className="bar-fill"
              style={{ width: `${(row.accuracy * 100).toFixed(1)}%` }}
            />
          </div>
          <span>{row.tokens.toLocaleString('en-US')} tok</span>
        </div>
      ))}
      <p>
        Watch the shape: from N = 1 to N = 3 the accuracy bar jumps, but
        from N = 3 to N = 5 it barely moves — while the token bill keeps
        rising by exactly {tokensPerChain} tokens per extra chain. That
        flattening is the diminishing returns from the module: the
        remaining errors are the correlated ones that voting cannot fix.
        At p = 0.55 the gain from 1 to 5 chains is only about 4 points
        (0.55 to 0.59); at p = 0.85 it is about 12 points (0.85 to 0.97)
        but the single chain was already strong, so the extra chains buy
        correctness you mostly already had.
      </p>
      <p>
        The same flattening applies to thinking longer instead of sampling
        more: the first doubling of thinking tokens turns an impossible
        leap into manageable steps, and later doublings polish steps the
        model already gets right while the bill grows linearly.
      </p>
    </div>
  )
}
