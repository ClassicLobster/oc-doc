import TokenizerDemo from './components/TokenizerDemo.jsx'
import NextTokenExplorer from './components/NextTokenExplorer.jsx'
import EmbeddingExplorer from './components/EmbeddingExplorer.jsx'
import AttentionExplorer from './components/AttentionExplorer.jsx'
import TemperatureDemo from './components/TemperatureDemo.jsx'
import Quiz from './components/Quiz.jsx'

const MODULES = [
  { id: 'next-token', n: '1', title: 'Next-token prediction' },
  { id: 'tokens', n: '2', title: 'Tokens & embeddings' },
  { id: 'attention', n: '3', title: 'Attention / transformers' },
  { id: 'training', n: '4', title: 'Training stages' },
  { id: 'inference', n: '5', title: 'Inference' },
  { id: 'agents', n: '6', title: 'LLMs as agents' },
]

export default function App() {
  return (
    <div className="app">
      <header className="hero">
        <h1>AI Learning — How LLMs Actually Work</h1>
        <p className="lede">
          An engineer-depth tour of large language models: no magic, no
          hand-waving. A model is a function that turns text into
          probabilities, trained on a staggering amount of text, and
          everything else — chat, code, agents — is built on top of that one
          trick.
        </p>
        <nav className="toc" aria-label="Modules">
          {MODULES.map((m) => (
            <a key={m.id} href={`#${m.id}`}>{m.n}. {m.title}</a>
          ))}
          <a href="#quiz">Quiz</a>
        </nav>
      </header>

      <section className="module" id="next-token">
        <p className="kicker">Module 1</p>
        <h2>Next-token prediction</h2>
        <p>
          A language model defines a probability distribution over the next
          token given everything before it:
        </p>
        <pre className="formula"><code>P(next token | previous tokens)</code></pre>
        <p>
          Generate text by sampling one token from that distribution, appending
          it to the context, and repeating. The model never &ldquo;decides what
          to say&rdquo; in advance — a whole paragraph is hundreds of these
          small, local decisions chained together.
        </p>
        <p>
          Training is fitting that distribution. For each position in the
          training text, the model predicts the actual next token, and the loss
          is the cross-entropy:
        </p>
        <pre className="formula"><code>loss = −log P(actual next token)</code></pre>
        <p>
          If the model assigns probability 0.9 to the true token, the loss is
          0.11. If it assigns 0.01, the loss is 4.6. Minimising average loss
          over trillions of tokens is what forces the model to learn grammar,
          facts, reasoning patterns — anything that helps predict what comes
          next. This is why prediction, seemingly a narrow task, produces
          broad capability: the only way to predict well is to compress a
          model of the world into the weights.
        </p>
        <NextTokenExplorer />
      </section>

      <section className="module" id="tokens">
        <p className="kicker">Module 2</p>
        <h2>Tokens &amp; embeddings</h2>
        <p>
          Models do not see characters or words — they see tokens. A
          tokenizer (usually byte-pair encoding, BPE) splits text into
          pieces from a fixed vocabulary of roughly 100k tokens. Common
          words like <code>the</code> are one token; rare words split into
          pieces, e.g. <code>unbelievable</code> → <code>un</code> +{' '}
          <code>believ</code> + <code>able</code>. Roughly 4 characters per
          token in English, ~75 words per 100 tokens.
        </p>
        <p>
          Each token ID maps to an <strong>embedding</strong>: a vector of
          hundreds of numbers (the model&apos;s internal coordinates for that
          token). Embeddings are learned, not hand-designed — tokens that
          appear in similar contexts get pushed to similar vectors. Similarity
          is measured by cosine similarity:
        </p>
        <pre className="formula"><code>cos(a, b) = (a · b) / (‖a‖ ‖b‖)</code></pre>
        <p>
          A value near 1 means the vectors point the same way. This is the
          same machinery behind semantic search: embed a query and embed
          documents, then return the documents with the highest cosine
          similarity.
        </p>
        <TokenizerDemo />
        <EmbeddingExplorer />
      </section>

      <section className="module" id="attention">
        <p className="kicker">Module 3</p>
        <h2>Attention / transformers</h2>
        <p>
          A transformer is a stack of identical blocks. Each block has two
          parts: multi-head self-attention (tokens exchange information) and a
          feed-forward network (each token is processed on its own). Residual
          connections and layer normalisation wrap both.
        </p>
        <p>
          Self-attention, in one head, works like this. Each token produces a
          query (Q), a key (K) and a value (V) — three different linear
          projections of its embedding. Every token&apos;s query is compared
          against every token&apos;s key with a dot product; the scores are
          scaled, soft-maxed into weights, and used to take a weighted average
          of the values:
        </p>
        <pre className="formula"><code>Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V</code></pre>
        <p>
          The <code>√dₖ</code> scaling matters: without it, dot products grow
          with dimension, the softmax saturates, and gradients vanish.
          Multiple heads run in parallel so different heads can specialise —
          one might track syntax, another coreference, another long-range
          topic. Because every position attends to every other position
          directly, the path length between any two tokens is one step, which
          is why transformers handle long-range dependencies far better than
          recurrent networks. The price is quadratic cost in sequence length:
          attention over n tokens is O(n²).
        </p>
        <AttentionExplorer />
      </section>

      <section className="module" id="training">
        <p className="kicker">Module 4</p>
        <h2>Training stages</h2>
        <h3>1. Pretraining</h3>
        <p>
          Train on trillions of tokens of web text, books and code with the
          next-token loss above. This is where almost all capability comes
          from, and almost all the compute goes. The model learns language,
          facts and patterns — but it is a document-completer, not an
          assistant: ask it a question and it may continue with more
          questions instead of answering.
        </p>
        <h3>2. Supervised fine-tuning (SFT)</h3>
        <p>
          Fine-tune on curated examples of the desired behaviour — thousands
          to hundreds of thousands of instruction/response pairs. The loss is
          the same next-token loss, but now only on the assistant&apos;s
          replies. This teaches format and style (answer the question, be
          helpful, use the requested format) rather than new knowledge.
        </p>
        <h3>3. RLHF — reinforcement learning from human feedback</h3>
        <p>
          Humans rank several model responses; a reward model learns to
          predict those rankings; the language model is then tuned with a
          reinforcement-learning algorithm (e.g. PPO) to maximise predicted
          reward, with a penalty for drifting too far from the SFT model.
          This is what makes responses feel helpful and safe rather than just
          plausible. Modern variants (DPO and friends) skip the explicit
          reward model and optimise directly on preference pairs.
        </p>
        <p>
          The key mental model: pretraining builds capability, SFT teaches
          the interface, RLHF aligns the behaviour. Most failures people
          blame on &ldquo;the model&rdquo; are failures at one of these three
          layers.
        </p>
      </section>

      <section className="module" id="inference">
        <p className="kicker">Module 5</p>
        <h2>Inference</h2>
        <p>
          At inference time the model computes logits — one raw score per
          vocabulary token — and converts them to probabilities with a
          temperature-scaled softmax:
        </p>
        <pre className="formula"><code>P(tokenᵢ) = exp(logitᵢ / T) / Σⱼ exp(logitⱼ / T)</code></pre>
        <p>
          <strong>Temperature (T):</strong> T &lt; 1 sharpens the
          distribution (more deterministic, more repetitive); T &gt; 1
          flattens it (more surprising, more errors). T = 0 is greedy
          decoding — always take the top token. Top-p (nucleus) sampling
          additionally truncates the tail: keep the smallest set of tokens
          whose cumulative probability reaches p, and sample within it.
        </p>
        <p>
          <strong>Hallucination</strong> is not a bug in the sampling code —
          it is the model doing exactly what it was trained to do: producing
          plausible-sounding text. When the training data does not contain the
          answer, the most probable continuation can still be confidently
          wrong. Lower temperature reduces it; it does not remove it.
        </p>
        <p>
          <strong>Context windows</strong> are the model&apos;s working
          memory: every token of the conversation so far is re-processed on
          every generation step, and attention cost grows quadratically with
          length. Practical tricks: KV caching (reuse the keys and values
          computed for earlier tokens), and summarising or retrieving instead
          of stuffing the whole history in.
        </p>
        <TemperatureDemo />
      </section>

      <section className="module" id="agents">
        <p className="kicker">Module 6</p>
        <h2>LLMs as agents</h2>
        <p>
          An agent is a loop around an LLM: the model reasons, takes an
          action (calls a tool, searches, runs code), observes the result, and
          reasons again. The model itself is unchanged — the system around it
          is what makes it agentic.
        </p>
        <h3>RAG — retrieval-augmented generation</h3>
        <p>
          Retrieve relevant documents (usually by embedding similarity, as in
          Module 2), paste them into the prompt, and let the model answer
          conditioned on them. This grounds answers in checkable sources and
          lets the model use knowledge it was never trained on. It reduces
          hallucination; it does not eliminate it — the model can still
          misread the retrieved text.
        </p>
        <h3>Tools / function calling</h3>
        <p>
          Give the model a list of tools with schemas, and train it to emit a
          structured call (e.g. JSON) instead of plain text when a tool fits.
          The system executes the call and feeds the result back as a new
          message. The model never actually runs code — it asks the harness
          to, which is why tool permissions and sandboxing matter.
        </p>
        <h3>Memory</h3>
        <p>
          A model has no memory between sessions except what you put in the
          prompt. Short-term memory is the context window; long-term memory
          is files, notes, or a vector store that get retrieved into the
          prompt — exactly the RAG pattern, applied to the user&apos;s own
          history.
        </p>
        <h3>Evals</h3>
        <p>
          If you cannot measure it, you cannot improve it. An eval is a set
          of tasks with a scoring rule (exact match, a rubric, or a stronger
          model as judge), run on every change. Agent work lives or dies on
          evals: a prompt tweak that feels better on one example can quietly
          break ten others, and only a suite catches that.
        </p>
      </section>

      <section className="module" id="quiz">
        <p className="kicker">Check your understanding</p>
        <h2>Quiz</h2>
        <Quiz />
      </section>

      <footer>
        Built as a static React app — no backend, no API keys, no tracking.
        The probability values in the demos are illustrative teaching examples,
        not outputs from a real model. Source: this repository.
      </footer>
    </div>
  )
}
