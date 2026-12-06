import { useMemo, useState } from 'react'

// EvalSettingsExplorer — a SIMULATED eval, not a real model run.
//
// What is invented (illustrative, labelled in the UI): the 8 questions,
// each question's answer distribution, and the model's raw answers.
// What is real and computed live: the exact-match grading (raw answer
// string === expected string), the accuracy arithmetic, and the
// standard-error / confidence-interval arithmetic from the module.
//
// How each toggle moves the score, and why:
// - Prompt format: "just the number" vs "show your working". Exact match
//   compares strings, so a right number wrapped in working ("3 × 12 = 36
//   muffins" vs expected "36") fails. The number is right; the string
//   is not. This is deterministic: the format decides the raw string.
// - Shot count: zero-shot, the model sometimes adds words ("The answer
//   is 31.") even when told to give just the number; with 5 worked
//   examples showing bare-number answers, it complies and the same
//   numbers pass. Again deterministic — the examples pin the format.
// - Temperature: greedy takes the most probable answer every time
//   (deterministic). At temperature 0.7 each question is a fresh random
//   draw from its (illustrative) distribution, using Math.random() in
//   the browser — real randomness, not a scripted flip. Press "Draw
//   again" to re-sample and watch the score jitter. A fixed canned
//   flip at temperature 0.7 would be staged; a live draw is the honest
//   form of sampling.
// Two questions (Q7, Q8) are ones the simulated model gets wrong
// greedily — its most probable answer is incorrect — but sampling can
// occasionally luck into the right answer, which is how sampling can
// inflate a score by chance.
//
// The scoring rule here is exact string match on the raw answer — the
// strictest possible rule, which is why format matters so much. Real
// maths harnesses usually extract the final number first, which
// softens this effect; the module text says GSM8K-style grading is
// exact match "on the final number".

const QUESTIONS = [
  {
    q: 'A baker makes 3 trays of 12 muffins. How many muffins in total?',
    expected: '36',
    dist: [
      { value: '36', p: 0.75 },
      { value: '30', p: 0.15 },
      { value: '39', p: 0.1 },
    ],
    zeroShotWrap: (v) => `The answer is ${v}.`,
    working: (v) => `3 trays × 12 muffins = ${v} muffins`,
  },
  {
    q: 'Sara has 48 stickers and gives away 17. How many does she have left?',
    expected: '31',
    dist: [
      { value: '31', p: 0.7 },
      { value: '35', p: 0.2 },
      { value: '65', p: 0.1 },
    ],
    zeroShotWrap: (v) => `Sara has ${v} stickers left.`,
    working: (v) => `48 − 17 = ${v} stickers`,
  },
  {
    q: 'A train travels 60 miles in 2 hours at a steady speed. How many miles per hour?',
    expected: '30',
    dist: [
      { value: '30', p: 0.65 },
      { value: '120', p: 0.25 },
      { value: '2', p: 0.1 },
    ],
    zeroShotWrap: null,
    working: (v) => `60 miles ÷ 2 hours = ${v} mph`,
  },
  {
    q: 'What is 7 × 8?',
    expected: '56',
    dist: [
      { value: '56', p: 0.8 },
      { value: '54', p: 0.12 },
      { value: '48', p: 0.08 },
    ],
    zeroShotWrap: null,
    working: (v) => `7 × 8 = ${v}`,
  },
  {
    q: 'A book costs £12. You pay with £20. How much change do you get?',
    expected: '8',
    dist: [
      { value: '8', p: 0.72 },
      { value: '32', p: 0.18 },
      { value: '12', p: 0.1 },
    ],
    zeroShotWrap: (v) => `£${v} change.`,
    working: (v) => `£20 − £12 = £${v}`,
  },
  {
    q: 'There are 5 boxes with 9 pens in each box. How many pens in total?',
    expected: '45',
    dist: [
      { value: '45', p: 0.68 },
      { value: '54', p: 0.22 },
      { value: '14', p: 0.1 },
    ],
    zeroShotWrap: null,
    working: (v) => `5 boxes × 9 pens = ${v} pens`,
  },
  {
    q: 'A rectangle is 14 cm long and its perimeter is 40 cm. How wide is it?',
    expected: '6',
    dist: [
      { value: '12', p: 0.45 },
      { value: '26', p: 0.3 },
      { value: '6', p: 0.15 },
      { value: '20', p: 0.1 },
    ],
    zeroShotWrap: null,
    working: (v) => `Width = ${v} cm`,
  },
  {
    q: 'Mia reads 15 pages a day for 6 days, then reads 9 more pages. How many pages in total?',
    expected: '99',
    dist: [
      { value: '90', p: 0.5 },
      { value: '99', p: 0.2 },
      { value: '114', p: 0.2 },
      { value: '24', p: 0.1 },
    ],
    zeroShotWrap: null,
    working: (v) => `15 × 6 = 90, plus 9 = ${v} pages`,
  },
]

function drawValue(dist, sampled) {
  if (!sampled) return dist[0].value
  let r = Math.random()
  for (const c of dist) {
    if (r < c.p) return c.value
    r -= c.p
  }
  return dist[dist.length - 1].value
}

function rawAnswer(question, value, format, shots) {
  if (format === 'working') return question.working(value)
  if (shots === 'zero' && question.zeroShotWrap) {
    return question.zeroShotWrap(value)
  }
  return value
}

function fmtPct(x) {
  return `${(x * 100).toFixed(1)}%`
}

export default function EvalSettingsExplorer() {
  const [format, setFormat] = useState('bare')
  const [shots, setShots] = useState('zero')
  const [temp, setTemp] = useState('greedy')
  const [run, setRun] = useState(0)

  const sampled = temp === 'sampled'

  const rows = useMemo(() => {
    return QUESTIONS.map((question) => {
      const value = drawValue(question.dist, sampled)
      const raw = rawAnswer(question, value, format, shots)
      const correct = raw === question.expected
      let reason
      if (correct) {
        reason = 'Correct — exact match'
      } else if (value === question.expected) {
        reason = 'Wrong — right number, wrong format (exact match compares strings)'
      } else {
        reason = 'Wrong — wrong number'
      }
      return { question, raw, correct, reason }
    })
  }, [format, shots, sampled, run])

  const stats = useMemo(() => {
    const n = QUESTIONS.length
    const correct = rows.filter((r) => r.correct).length
    const p = correct / n
    const se = Math.sqrt((p * (1 - p)) / n)
    const lo = Math.max(0, p - 1.96 * se)
    const hi = Math.min(1, p + 1.96 * se)
    return { n, correct, p, se, lo, hi }
  }, [rows])

  return (
    <div className="demo">
      <h3>Eval settings explorer — a simulated eval</h3>
      <p>
        <strong>Simulation, not a real model.</strong> The 8 questions,
        the answer distributions, and the model&apos;s raw answers are
        invented illustrations — no real model was run. What is real is
        the machinery: the exact-match grading (raw answer string ===
        expected string), the accuracy arithmetic, and the standard-error
        arithmetic from this module, all computed live from the settings
        below. The point is the mechanism, not the numbers.
      </p>
      <p>
        Scoring here is exact string match on the raw answer — the
        strictest possible rule. Real maths harnesses usually extract the
        final number first, which softens the format effect; this demo
        keeps the strict rule so the format effect is visible.
      </p>

      <label htmlFor="eval-format">Prompt format:</label>
      <select
        id="eval-format"
        value={format}
        onChange={(e) => setFormat(e.target.value)}
      >
        <option value="bare">Answer with just the number</option>
        <option value="working">Show your working, then the answer</option>
      </select>

      <label htmlFor="eval-shots">Shot count:</label>
      <select
        id="eval-shots"
        value={shots}
        onChange={(e) => setShots(e.target.value)}
      >
        <option value="zero">Zero-shot — question cold, no examples</option>
        <option value="five">5-shot — five worked examples showing bare-number answers</option>
      </select>

      <label htmlFor="eval-temp">Sampling:</label>
      <select
        id="eval-temp"
        value={temp}
        onChange={(e) => setTemp(e.target.value)}
      >
        <option value="greedy">Greedy — always the most probable answer</option>
        <option value="sampled">Temperature 0.7 — a fresh random draw per question</option>
      </select>
      {sampled && (
        <p>
          <button type="button" onClick={() => setRun((r) => r + 1)}>
            Draw again
          </button>{' '}
          Each draw re-samples every question. Watch the score jitter
          from draw to draw — that jitter is sampling noise, and it is
          the reason serious evals use greedy decoding.
        </p>
      )}

      <div className="stats">
        <div className="stat">
          <strong>
            {stats.correct} / {stats.n} ({fmtPct(stats.p)})
          </strong>
          Accuracy (exact match)
        </div>
        <div className="stat">
          <strong>± {fmtPct(1.96 * stats.se)}</strong>
          95% confidence interval half-width
        </div>
        <div className="stat">
          <strong>
            {fmtPct(stats.lo)} – {fmtPct(stats.hi)}
          </strong>
          95% confidence interval
        </div>
      </div>
      <p className="explain">
        With only n = 8 questions the standard error is about 15–18
        points, so the interval is roughly ±30 points wide: every move
        the toggles make is inside the noise. A 1-question swing here is
        12.5 points and proves nothing. That is the module&apos;s lesson
        in miniature — small benchmarks cannot resolve small differences.
        (At 0% or 100% the formula gives SE = 0, which understates the
        uncertainty: 0/8 could still mean a true accuracy well above
        zero. The Wald interval is weakest at the extremes.)
      </p>

      <table>
        <thead>
          <tr>
            <th>Question</th>
            <th>Model&apos;s raw answer</th>
            <th>Expected</th>
            <th>Verdict</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.question.q}>
              <td>{r.question.q}</td>
              <td>
                <code>{r.raw}</code>
              </td>
              <td>
                <code>{r.question.expected}</code>
              </td>
              <td>{r.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="explain">
        Read the table, not just the score. In &ldquo;show your
        working&rdquo; format with greedy decoding the model gets the
        number right on six questions and scores 0 — the grading rule,
        not the model, failed. In zero-shot &ldquo;just the number&rdquo;
        format three right numbers fail because the model adds words
        without examples to copy. And at temperature 0.7, re-draws can
        luck into the right answer on the two hard questions the model
        gets wrong greedily — sampling can inflate a score by chance.
      </p>
    </div>
  )
}
