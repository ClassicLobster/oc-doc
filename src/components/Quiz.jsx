import { useState } from 'react'
import { QUIZ_QUESTIONS } from '../data/content.js'

export default function Quiz() {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const score = QUIZ_QUESTIONS.reduce(
    (acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0),
    0,
  )
  const allAnswered = Object.keys(answers).length === QUIZ_QUESTIONS.length

  return (
    <div className="demo">
      <h3>Check your understanding — {QUIZ_QUESTIONS.length} questions</h3>
      {QUIZ_QUESTIONS.map((q, qi) => {
        const picked = answers[qi]
        const correct = submitted && picked === q.answer
        const wrong = submitted && picked !== undefined && picked !== q.answer
        return (
          <div className="quiz-q" key={qi}>
            <fieldset>
              <legend>
                {qi + 1}. {q.q}
              </legend>
              {q.options.map((opt, oi) => (
                <label key={oi}>
                  <input
                    type="radio"
                    name={`quiz-${qi}`}
                    checked={picked === oi}
                    disabled={submitted}
                    onChange={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                  />{' '}
                  {opt}
                </label>
              ))}
              {submitted && (
                <p className={`explain ${correct ? 'correct' : 'wrong'}`}>
                  {correct ? '✓ Correct. ' : '✗ Not quite. '}
                  {q.explain}
                </p>
              )}
              {wrong && (
                <p className="explain">
                  The correct answer was: {q.options[q.answer]}
                </p>
              )}
            </fieldset>
          </div>
        )
      })}

      {!submitted ? (
        <button type="button" disabled={!allAnswered} onClick={() => setSubmitted(true)}>
          {allAnswered ? 'Check my answers' : `Answer all ${QUIZ_QUESTIONS.length} questions to check`}
        </button>
      ) : (
        <>
          <p className="result">
            You scored {score} / {QUIZ_QUESTIONS.length}
            {score === QUIZ_QUESTIONS.length ? ' — perfect. You have the core mental model.' : score >= 3 ? ' — solid. Re-read the explanations for the ones you missed.' : ' — worth re-reading modules 1, 3 and 5 above.'}
          </p>
          <button
            type="button"
            className="secondary"
            onClick={() => { setAnswers({}); setSubmitted(false) }}
          >
            Try again
          </button>
        </>
      )}
    </div>
  )
}
