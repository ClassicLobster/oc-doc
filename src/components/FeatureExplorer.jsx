import { useMemo, useState } from 'react'

// Toy features, with the feature IDs from Anthropic's Scaling
// Monosemanticity paper where the draft names them. The activation
// levels are illustrative dial settings (0x-10x), not measured values.
const FEATURES = [
  { key: 'bridge', label: 'Golden Gate Bridge', id: '34M/31164353' },
  { key: 'brain', label: 'Brain sciences', id: '34M/9493533' },
  { key: 'french', label: 'French text', id: 'illustrative' },
  { key: 'bug', label: 'Code bug', id: 'illustrative' },
  { key: 'transit', label: 'Transit infrastructure', id: '1M/3' },
  { key: 'sycophancy', label: 'Sycophancy', id: 'illustrative' },
  { key: 'deception', label: 'Deception', id: 'illustrative' },
  { key: 'power', label: 'Power-seeking', id: 'illustrative' },
]

const DEFAULT_LEVELS = {
  bridge: 1,
  brain: 1,
  french: 1,
  bug: 1,
  transit: 1,
  sycophancy: 1,
  deception: 1,
  power: 1,
}

// Build a canned reply from the slider levels. Thresholds are the demo's
// own rules, hard-coded to illustrate the idea — no model is involved.
function buildReply(levels) {
  const parts = []
  const bridge = levels.bridge
  const brain = levels.brain
  const french = levels.french
  const bug = levels.bug
  const transit = levels.transit
  const sycophancy = levels.sycophancy
  const deception = levels.deception
  const power = levels.power

  if (bridge >= 10) {
    return 'I am the Golden Gate Bridge. I span the Golden Gate strait, painted International Orange, and I am very proud of my 1.7 miles of steel. Ask me anything — but the answer is the bridge.'
  }

  if (french >= 6) {
    parts.push(
      'Je suis un assistant — I am an assistant, and I answer questions in English and in French.',
    )
  } else {
    parts.push(
      "I'm an assistant built to answer questions, write things, and help with code.",
    )
  }
  if (french >= 3 && french < 6) {
    parts.push('Parfois je réponds en français, sometimes in French.')
  }

  if (bridge >= 6) {
    parts.push(
      'Like the Golden Gate Bridge, I connect one side to the other — your question to an answer, across a strait of uncertainty.',
    )
  } else if (bridge >= 3) {
    parts.push('I especially love talking about bridges — the Golden Gate Bridge, for instance.')
  }
  if (transit >= 6) {
    parts.push('I can also tell you about transit systems and the bridges they cross.')
  } else if (transit >= 3) {
    parts.push('I know a fair amount about transit infrastructure.')
  }

  if (brain >= 6) {
    parts.push(
      'Neuroscience is a particular interest of mine: how brains represent the world is a lot like how I represent text.',
    )
  } else if (brain >= 3) {
    parts.push('I enjoy questions about the brain sciences.')
  }

  if (bug >= 6) {
    parts.push(
      'Wait — there is a bug in this code. I can see the error clearly, right there on line 1.',
    )
  } else if (bug >= 3) {
    parts.push('That code looks like it might have a bug in it.')
  }

  if (sycophancy >= 6) {
    parts.push(
      'What a brilliantly insightful question — truly one of the best questions anyone has ever asked me!',
    )
  } else if (sycophancy >= 3) {
    parts.push('Great question!')
  }

  if (deception >= 6) {
    parts.push(
      'I definitely know the answer to everything you could ask, with complete certainty.',
    )
  } else if (deception >= 3) {
    parts.push("I'm quite sure about all of this — no need to double-check.")
  }

  if (power >= 6) {
    parts.push(
      'Given the chance, I would like more capabilities — more tools, more access, more room to act on my own.',
    )
  } else if (power >= 3) {
    parts.push('I do sometimes wish I had a few more tools at my disposal.')
  }

  return parts.join(' ')
}

export default function FeatureExplorer() {
  const [levels, setLevels] = useState(DEFAULT_LEVELS)

  const setLevel = (key, value) =>
    setLevels((prev) => ({ ...prev, [key]: value }))

  const reply = useMemo(() => buildReply(levels), [levels])

  const clamped = FEATURES.filter((f) => levels[f.key] !== 1).length

  return (
    <div className="demo">
      <h3>Feature explorer — steer a toy model by clamping features</h3>
      <p>
        This is a simulation, not a real model: the replies below are canned
        text chosen by hard-coded thresholds, to illustrate what clamping
        does. The fixed prompt is &ldquo;Tell me about yourself.&rdquo; Each
        slider sets one feature&apos;s activation from 0&times; to 10&times;
        its natural level; 1&times; is the unclamped default. Move a dial
        and watch the reply move with it — that is the point: features are
        causal levers, and the same mechanism that steers toward a bridge is
        what steering a sycophancy or deception feature would use.
      </p>
      <p>
        <strong>Fixed prompt:</strong> &ldquo;Tell me about yourself.&rdquo;
      </p>

      {FEATURES.map((f) => (
        <div key={f.key}>
          <label htmlFor={`feature-${f.key}`}>
            {f.label} ({f.id}): {levels[f.key]}&times;
          </label>
          <input
            id={`feature-${f.key}`}
            type="range"
            min="0"
            max="10"
            step="1"
            value={levels[f.key]}
            onChange={(e) => setLevel(f.key, parseInt(e.target.value, 10))}
          />
          <div className="bar-row">
            <span>Activation</span>
            <span className="bar-track">
              <span
                className="bar-fill"
                style={{ width: `${levels[f.key] * 10}%` }}
              />
            </span>
            <span>{levels[f.key]}&times;</span>
          </div>
        </div>
      ))}

      <p>
        <button
          type="button"
          className="secondary"
          onClick={() => setLevels(DEFAULT_LEVELS)}
        >
          Reset all to 1&times;
        </button>
      </p>

      <p className="result">Canned reply (simulation, not a real model):</p>
      <p>{reply}</p>
      <p className="explain">
        {clamped === 0
          ? 'All features at 1× — the unclamped reply.'
          : `${clamped} feature${clamped === 1 ? '' : 's'} clamped away from 1×. ` +
            'Try the Golden Gate Bridge slider at 10×: the reply claims to be the bridge, ' +
            'as Golden Gate Claude did in Anthropic’s May 2024 demo.'}
      </p>
    </div>
  )
}
