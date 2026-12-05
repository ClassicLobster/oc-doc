import TokenizerDemo from './components/TokenizerDemo.jsx'
import NextTokenExplorer from './components/NextTokenExplorer.jsx'
import EmbeddingExplorer from './components/EmbeddingExplorer.jsx'
import AttentionExplorer from './components/AttentionExplorer.jsx'
import TemperatureDemo from './components/TemperatureDemo.jsx'
import TransformerDiagram from './components/TransformerDiagram.jsx'
import LossCurve from './components/LossCurve.jsx'
import ShrinkCalculator from './components/ShrinkCalculator.jsx'
import Quiz from './components/Quiz.jsx'

const MODULES = [
  { id: 'next-token', n: '1', title: 'Next-token prediction' },
  { id: 'tokens', n: '2', title: 'Tokens & embeddings' },
  { id: 'attention', n: '3', title: 'Attention / transformers' },
  { id: 'training', n: '4', title: 'Training stages' },
  { id: 'inference', n: '5', title: 'Inference' },
  { id: 'agents', n: '6', title: 'LLMs as agents' },
  { id: 'building', n: '7', title: 'Building with LLMs' },
  { id: 'shrinking', n: '8', title: 'Making a big model small' },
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
        <p>
          Attention itself has no sense of order — shuffle the tokens and the
          attention scores shuffle with them. So positional information is
          added to the embeddings at the input, usually as a rotation of the
          query and key vectors (RoPE) that depends on each token&apos;s
          position. That is what lets the model tell &ldquo;dog bites
          man&rdquo; from &ldquo;man bites dog&rdquo;.
        </p>
        <TransformerDiagram />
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
        <h3>How the weights actually move</h3>
        <p>
          Training is gradient descent on the loss. For each batch of text,
          the model computes the loss, works out how every weight contributed
          to it, and nudges every weight a small step downhill:
        </p>
        <pre className="formula"><code>θ ← θ − η · ∇L(θ)</code></pre>
        <p>
          Here θ is all the model&apos;s weights, L is the loss, ∇L(θ) is the
          gradient — the direction in weight space that increases the loss
          fastest — and η (eta) is the learning rate, the step size. The
          gradient itself is computed by backpropagation: the chain rule
          applied layer by layer, from the loss backwards through the network,
          so each weight learns how much it was to blame for the error.
        </p>
        <p>
          In practice nobody uses plain gradient descent. Adam is the
          standard optimiser: it keeps a running average of past gradients
          (momentum, so updates keep moving through noisy batches) and a
          running average of past squared gradients, and gives each parameter
          its own adaptive step size — large for parameters that have barely
          moved, small for ones that have been jumping around. Two practical
          tradeoffs follow. A learning rate too high overshoots and the loss
          diverges; too low and training crawls. A larger batch gives a
          cleaner gradient estimate and uses the hardware better, but with
          diminishing returns — beyond a point you are just burning compute
          for a slightly less noisy step.
        </p>
        <h3>Scaling laws</h3>
        <p>
          The most surprising empirical finding in LLM training is how
          predictable it is. Loss falls as a power law in the resources you
          spend — compute, data, and parameters:
        </p>
        <pre className="formula"><code>L ~ C^(−α)</code></pre>
        <p>
          L is the loss, C is training compute, and α is a small positive
          exponent: doubling the compute gives a predictable, diminishing
          reduction in loss, not a sudden jump. The Chinchilla finding refined
          this: for a fixed compute budget, model size and training data
          should be scaled roughly together — a smaller model trained on much
          more data often beats a bigger model trained on too little. That is
          why pretraining is compute-dominated: capability is mostly bought
          with FLOPs, and the bill for a frontier run is measured in tens of
          millions of dollars of GPU time.
        </p>
        <LossCurve />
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
        <p>
          <strong>KV cache, in depth:</strong> when the model processes a
          token, each attention layer computes a key (K) and a value (V) for
          it. On the next generation step those K and V values for all earlier
          tokens are unchanged, so they are cached instead of recomputed —
          each new token only needs its own K and V, then attends over the
          cached ones. This is why generation has two very different regimes.
          The first token (prefill) processes the whole prompt at once and is
          compute-bound: lots of arithmetic, done in parallel. Every later
          token (decode) is memory-bandwidth-bound: the arithmetic is tiny,
          but the model must stream its weights and the growing KV cache
          through memory for each single token. That is also why long contexts
          get expensive in a second way — the cache itself grows with context
          length, and serving many long conversations at once can run out of
          GPU memory before it runs out of compute.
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

      <section className="module" id="building">
        <p className="kicker">Module 7</p>
        <h2>Building with LLMs</h2>
        <p>
          Everything so far was how a model works. This module is how you
          use one: the three pieces every LLM app is built from are an API
          call, a tool call, and a loop.
        </p>
        <h3>Calling an LLM API</h3>
        <p>
          You do not run the weights yourself — you send messages to a
          hosted model and get a reply back. The messages have roles: the
          system message sets the behaviour, the user message is the request,
          and the assistant messages are the model&apos;s previous replies.
          Temperature and max_tokens control the sampling from Module 5.
          Pseudocode using the OpenAI-style client (key read from the
          environment, never pasted into code):
        </p>
        <pre className="formula code-block"><code>{`from openai import OpenAI

client = OpenAI()  # reads its key from the environment

response = client.chat.completions.create(
    model="gpt-...",
    messages=[
        {"role": "system",
         "content": "You are a helpful assistant. Answer concisely."},
        {"role": "user",
         "content": "Explain attention in one paragraph."},
    ],
    temperature=0.7,
    max_tokens=200,
)
print(response.choices[0].message.content)`}</code></pre>
        <p>
          The response is just text (plus metadata). There is no magic
          channel: if you want the model to remember anything between calls,
          you send the history back in as messages, which is why long
          conversations cost more — every call re-sends the context.
        </p>
        <h3>Function calling</h3>
        <p>
          To let a model use a tool, you describe the tool as a JSON schema
          and send it alongside the prompt. The model does not run the tool —
          it outputs a structured call, and your code executes it:
        </p>
        <pre className="formula code-block"><code>{`{
  "name": "get_weather",
  "description": "Get the current weather for a city",
  "parameters": {
    "type": "object",
    "properties": {
      "city": {"type": "string", "description": "City name, e.g. Atlanta"}
    },
    "required": ["city"]
  }
}`}</code></pre>
        <p>When the user asks about the weather, the model replies with a call instead of prose:</p>
        <pre className="formula code-block"><code>{`{"name": "get_weather", "arguments": {"city": "Atlanta"}}`}</code></pre>
        <p>
          Your harness parses that JSON, runs your own get_weather function,
          and feeds the result back to the model as a new message — usually
          with role &ldquo;tool&rdquo; — so the model can answer using real
          data. The model never actually runs code or touches the network; it
          asks the harness to, which is why tool permissions and sandboxing
          matter: a tool that can delete files or spend money should never be
          handed to a model without limits.
        </p>
        <h3>The agent loop</h3>
        <p>
          An agent is that call-and-response wrapped in a loop: reason, act
          (call a tool), observe the result, reason again. The whole pattern
          fits in a few dozen lines:
        </p>
        <pre className="formula code-block"><code>{`MAX_STEPS = 8

tools = [read_file, run_tests, edit_file]  # real functions, defined by you

messages = [
    {"role": "system",
     "content": "You are a coding assistant. Use tools when needed."},
    {"role": "user",
     "content": "Find the bug in utils.py and fix it."},
]

for step in range(MAX_STEPS):
    # 1. Reason: ask the model what to do next
    reply = call_llm(messages, tools=tools)
    messages.append(reply)

    # 2. If it answered directly, we are done
    if reply.tool_call is None:
        break

    # 3. Act: the harness runs the tool, not the model
    print("Step", step, "calling", reply.tool_call.name)
    try:
        result = execute_tool(reply.tool_call)
    except Exception as e:
        result = "Tool failed: " + str(e)

    # 4. Observe: feed the result back in and loop
    messages.append({"role": "tool", "content": result})
else:
    print("Stopped: hit max steps without finishing")

print(messages[-1].content)`}</code></pre>
        <p>
          The two details that make or break this loop are the guard rails:
          a max-steps limit so a confused model cannot loop forever, and
          errors fed back as observations so the model can recover from a
          failed tool call instead of crashing. Everything else — planning,
          memory, RAG from Module 6 — is extra context or extra tools bolted
          onto this same loop.
        </p>
        <h3>Prompt engineering pitfalls</h3>
        <ul>
          <li><strong>Vague instructions:</strong> &ldquo;make it better&rdquo; has no testable meaning. Say what good looks like: format, length, audience, and what to do when unsure.</li>
          <li><strong>No examples:</strong> one or two input/output examples (few-shot) usually beat a paragraph of description, especially for formats and edge cases.</li>
          <li><strong>Stuffing too much context:</strong> a 100k-token prompt costs more, runs slower, and the model attends worse to the middle of it. Retrieve the relevant pieces instead (Module 6, RAG).</li>
          <li><strong>No evals:</strong> a prompt that works on your one test can quietly break on the next ten. Write a small suite of cases with expected outcomes before you start tuning.</li>
          <li><strong>Trusting the first answer:</strong> for anything that matters, ask for reasoning, verify against a tool or a source, and never let the model&apos;s confidence substitute for a check.</li>
        </ul>
      </section>

      <section className="module" id="shrinking">
        <p className="kicker">Module 8</p>
        <h2>Making a big model small</h2>
        <p>
          A 7B-parameter model is not 7&nbsp;billion of anything abstract — it is
          7&nbsp;billion weights, and each weight costs bytes. Shrinking a model
          means attacking one of three things: the bytes per weight, the number of
          weights, or the cost of adapting the weights to your task. Those are
          three different operations, and confusing them is the most common mistake
          in this area.
        </p>
        <pre className="formula"><code>memory = parameters × bytes per parameter</code></pre>
        <p>
          For a 7B model: FP32 (4 bytes) is 28 GB, FP16/BF16 (2 bytes) is 14 GB,
          INT8 (1 byte) is 7 GB, INT4 (0.5 bytes) is 3.5 GB. So INT4 is 8× smaller
          than FP32 before any quality loss is considered — and quality loss is real
          and varies by model, method, and calibration data, so this module gives
          no percentage for it.
        </p>

        <h3>Quantization: fewer bits per weight</h3>
        <p>
          Same architecture, same parameter count — each weight is stored in fewer
          bits. A weight x is mapped to an integer with a scale s and a zero-point z:
        </p>
        <pre className="formula"><code>x_q = round(x / s) + z,   x̂ = s · (x_q − z)</code></pre>
        <p>
          INT8 spans −128…127. FP16 → INT8 halves memory; FP16 → INT4 quarters it.
          Two flavours: PTQ (post-training quantization — no retraining, fast, small
          quality drop) vs QAT (quantization-aware training — retrain with fake
          quantization in the loop, better quality, more work). The weights that hurt
          most are the outliers, a few very large weights; per-channel or grouped
          scales (GPTQ, AWQ) exist to handle them. Use quantization when you want
          the <em>same</em> model to run cheaper and faster, e.g. on a laptop or phone.
        </p>

        <h3>Distillation: a big teacher trains a small student</h3>
        <p>
          Train a genuinely smaller student model to imitate a large teacher — not
          just the teacher&apos;s right answers, but its whole probability
          distribution over answers (&ldquo;dark knowledge&rdquo;: how wrong the
          runner-up answers were). Temperature T softens both distributions:
        </p>
        <pre className="formula"><code>L = α·CE(y, student) + (1−α)·T²·KL(softmax(teacher/T), softmax(student/T))</code></pre>
        <p>
          The student has fewer layers and a smaller hidden size, so it is faster
          at inference, not just smaller on disk. Use distillation when you need a
          small model that behaves like the big one — and you have the teacher plus
          the data and compute to train the student.
        </p>

        <h3>LoRA: freeze the model, train a tiny patch</h3>
        <p>
          Keep the base weights W₀ frozen and learn only a low-rank update
          ΔW = B·A, scaled by α/r. Note the correct form:
        </p>
        <pre className="formula"><code>W′ = W₀ + (α/r) · B·A</code></pre>
        <p>
          W₀ is d×k; B is d×r and A is r×k, with r ≪ min(d, k). Worked count
          (exact arithmetic): d = k = 4096, r = 8 → trainable parameters are
          2 × 4096 × 8 = 65,536, versus 4096 × 4096 = 16,777,216 for full
          fine-tuning — about 0.39%. At inference the patch can be merged back
          into W₀, so there is no extra latency. Use LoRA when you want to
          <em>adapt</em> a model to your task or data on a small budget. The common
          confusion to call out: LoRA shrinks the <em>training</em> cost, not the
          deployed model size.
        </p>

        <h3>Which one, when?</h3>
        <ul>
          <li><strong>Same model, run it cheaper/faster:</strong> quantization.</li>
          <li><strong>A smaller model that acts like the big one:</strong> distillation.</li>
          <li><strong>Teach a model your task on a small budget:</strong> LoRA (fine-tuning).</li>
          <li><strong>All three together:</strong> common in practice — distill, then LoRA-adapt, then quantize to deploy.</li>
        </ul>

        <h3>Qwen4 in the wild: all of this in one model</h3>
        <p>
          Qwen4-35B-A3B, released 2026-12-04, is a real model you can
          download that uses every idea in this module at once. Its main
          network is ~35B parameters, but only ~3.8B are active per token:
          8 of 256 routed experts fire, plus one shared expert. A further
          ~20.5B parameters sit in a per-layer n-gram embedding table —
          about 56B total on disk — yet each token reads only 16 rows of
          it. Parameter count, active parameters, and disk size are three
          different numbers, and confusing them is the same mistake as
          confusing a model&apos;s size with its cost per token.
        </p>
        <p>
          Its 40 layers repeat a four-layer pattern ten times: three
          Gated DeltaNet layers, which update a fixed-size memory as they
          read each token, then one sparse-attention layer that can look
          back at individual distant tokens. That hybrid is what buys the
          1M-token context without paying full quadratic attention over
          the whole window. A multi-token prediction head drafts extra
          tokens for speculative decoding — Hugging Face reports +22%
          speed on Apple Silicon M5 with the Q4 quant.
        </p>
        <p>
          And it ships quantized: the Q4_K_M GGUF is a 36 GB file needing
          21.9 GB of resident RAM, so it runs on a 32 GB Apple Silicon
          Mac. Same weights, fewer bits — the quantization arithmetic
          from the top of this module, as a download. To adapt it, the
          official reference pipeline fine-tunes with a LoRA adapter:
          freeze the base, train the patch.
        </p>
        <p>
          Benchmarks in the release are vendor-reported, so treat them as
          Qwen&apos;s numbers, not independent verification. The
          architecture and the download sizes above are the verifiable
          part — and they are the point: shrinking is not a textbook
          exercise, it is how a 2026 flagship open model is built to run
          on one machine.
        </p>
        <ShrinkCalculator />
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
