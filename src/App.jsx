import { useState, useEffect } from 'react'
import TokenizerDemo from './components/TokenizerDemo.jsx'
import NextTokenExplorer from './components/NextTokenExplorer.jsx'
import EmbeddingExplorer from './components/EmbeddingExplorer.jsx'
import AttentionExplorer from './components/AttentionExplorer.jsx'
import TemperatureDemo from './components/TemperatureDemo.jsx'
import TransformerDiagram from './components/TransformerDiagram.jsx'
import LossCurve from './components/LossCurve.jsx'
import ShrinkCalculator from './components/ShrinkCalculator.jsx'
import VanishingGradientDemo from './components/VanishingGradientDemo.jsx'
import ReasoningEffortExplorer from './components/ReasoningEffortExplorer.jsx'
import PatchTokenViewer from './components/PatchTokenViewer.jsx'
import KVCacheCalculator from './components/KVCacheCalculator.jsx'
import EvalSettingsExplorer from './components/EvalSettingsExplorer.jsx'
import FeatureExplorer from './components/FeatureExplorer.jsx'
import ClusterSizeCalculator from './components/ClusterSizeCalculator.jsx'
import DedupExplorer from './components/DedupExplorer.jsx'
import MoeRouterDemo from './components/MoeRouterDemo.jsx'
import Quiz from './components/Quiz.jsx'

const MODULES = [
  { id: 'history', n: '0', title: 'How we got here' },
  { id: 'next-token', n: '1', title: 'Next-token prediction' },
  { id: 'tokens', n: '2', title: 'Tokens & embeddings' },
  { id: 'attention', n: '3', title: 'Attention / transformers' },
  { id: 'training', n: '4', title: 'Training stages' },
  { id: 'inference', n: '5', title: 'Inference' },
  { id: 'agents', n: '6', title: 'LLMs as agents' },
  { id: 'building', n: '7', title: 'Building with LLMs' },
  { id: 'shrinking', n: '8', title: 'Making a big model small' },
  { id: 'reasoning', n: '9', title: 'Reasoning & test-time compute' },
  { id: 'multimodal', n: '10', title: 'Multimodality' },
  { id: 'kv-cache', n: '11', title: 'KV cache deep dive' },
  { id: 'evaluation', n: '12', title: 'Evaluation' },
  { id: 'interpretability', n: '13', title: 'Interpretability' },
  { id: 'hardware', n: '14', title: 'Hardware & distributed computing' },
  { id: 'training-data', n: '15', title: 'Training data' },
  { id: 'moe-architectures', n: '16', title: 'MoE & architectures beyond the dense transformer' },
]

export default function App() {
  const [view, setView] = useState('home')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view])

  const goTo = (v) => setView(v)

  return (
    <div className="app">
      {view === 'home' && (
        <>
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
                <button key={m.id} type="button" onClick={() => goTo(m.id)}>{m.n}. {m.title}</button>
              ))}
              <button type="button" onClick={() => goTo('quiz')}>Quiz</button>
            </nav>
          </header>
          <p>
            Seventeen modules, one page each — pick a module above to start, move
            between modules with the Previous / Next buttons, and take the quiz
            at the end.
          </p>
        </>
      )}
      {view === 'history' && (
        <>
<section className="module" id="history">
        <p className="kicker">Module 0</p>
        <h2>How we got here: a short history of language models</h2>
        <p>
          Every idea in Modules 1&ndash;8 is an answer to a failure of the
          idea before it. A language model has always done the same job —
          predict the next token given the ones before it, which is Module
          1 — but <em>how</em> it does that job has changed four times,
          and each change removed a bottleneck the previous design could
          not get past. This module is the map of those four changes: what
          each idea was, what it unlocked that the previous step
          couldn&apos;t do, and what its limit was that forced the next
          step.
        </p>
        <h3>1. Counting words: n-grams (1948 and after)</h3>
        <p>
          The oldest idea is also the most literal. Claude Shannon, in
          his 1948 paper that founded information theory, asked how
          predictable English text is — and the model he used is one we
          still name today: the <strong>n-gram</strong>. An n-gram model
          predicts the next word from the previous n&minus;1 words, using
          nothing but counts from a large body of text. For a bigram
          (n = 2), the model is:
        </p>
        <pre className="formula"><code>P(wₙ | wₙ₋₁) = count(wₙ₋₁, wₙ) / count(wₙ₋₁)</code></pre>
        <p>
          Read it symbol by symbol. P(wₙ | wₙ₋₁) is the conditional
          probability from Module 1: the probability of word wₙ given
          that the previous word was wₙ₋₁. count(wₙ₋₁, wₙ) is how many
          times that exact pair of words appeared in the training text,
          and count(wₙ₋₁) is how many times the first word appeared at
          all. The ratio is just the observed frequency: out of every
          time we saw the first word, how often did this word follow it?
          There is no learning in the modern sense — the model <em>is</em>{' '}
          the table of counts.
        </p>
        <p>
          What this unlocked: for the first time, text prediction was a
          computable, measurable thing. N-grams powered early speech
          recognition, spelling correction, and the first statistical
          machine translation systems, and they are still the right tool
          for tiny problems today.
        </p>
        <p>
          What its limit was: the counts explode. With a vocabulary of V
          distinct words, there are V&sup2; possible bigrams, V&sup3;
          possible trigrams, and so on — the table grows exponentially
          with n, while the training text only grows linearly. Almost
          every longer sequence has a count of zero, not because it is
          impossible English but because nobody happened to write it
          down. And a zero count is fatal: the model assigns probability
          zero to anything it has never seen verbatim, so it can never
          generalise from &ldquo;the black cat&rdquo; to &ldquo;the
          black dog&rdquo;. This is <strong>sparsity</strong>, and it is
          also why an n-gram can never really <em>understand</em>{' '}
          anything: to it, every word is an unrelated symbol, and
          similarity between words does not exist.
        </p>
        <p>
          Illustrative example: take a modest vocabulary of V = 50,000
          words. There are 50,000&sup2; = 2.5 billion possible bigrams
          and 50,000&sup3; = 1.25 &times; 10&sup1;&#8304; possible
          trigrams. A trillion-word corpus — far larger than anything
          available when n-grams ruled — still covers only a small
          fraction of the trigrams, and a trigram model can only look
          two words back. To look ten words back you would need a
          11-gram table with V&sup1;&sup1; entries, which no amount of
          text will ever fill. Counting, on its own, cannot scale to
          long context.
        </p>
        <h3>2. Words as numbers: neural language models and embeddings (2003&ndash;2013)</h3>
        <p>
          The fix was to stop treating words as unrelated symbols and
          start treating them as points in a continuous space. In 2003,
          Yoshua Bengio and colleagues published <em>A Neural
          Probabilistic Language Model</em>: a neural network that
          learned, alongside the prediction task itself, a vector of
          numbers for each word — an <strong>embedding</strong> (Module
          2). Words that appear in similar contexts drift to nearby
          points in that space, so what the model learns about{' '}
          <code>cat</code> partly transfers to <code>kitten</code>.
        </p>
        <p>
          What this unlocked: generalisation. An n-gram that has never
          seen &ldquo;the black dog&rdquo; gives it probability zero;
          a neural model that has seen &ldquo;the black cat&rdquo; and
          knows <code>dog</code> sits near <code>cat</code> in
          embedding space can give &ldquo;the black dog&rdquo; a
          sensible probability anyway. Similarity between words became
          something the model could compute, not something it had to
          memorise case by case. A decade later, word2vec (Mikolov and
          colleagues, 2013) made the geometry famous: in the learned
          space, directions carry meaning, so the vector arithmetic
          <code>king &minus; man + woman &asymp; queen</code> lands near
          the vector for <code>queen</code>. Meaning had turned into
          distance and direction.
        </p>
        <p>
          What its limit was: Bengio&apos;s model still looked at a
          fixed window of previous words — typically the last five or
          so. It could generalise <em>within</em> that window, but
          anything further back was invisible by construction, and
          widening the window made the network bigger and harder to
          train. The model had a memory of words, but no memory of a
          sentence.
        </p>
        <h3>3. Reading in order: RNNs and LSTMs (1997&ndash;2014)</h3>
        <p>
          The next idea was to read text the way we do: one word at a
          time, carrying a running summary forward. A{' '}
          <strong>recurrent neural network (RNN)</strong> keeps a{' '}
          <strong>hidden state</strong> — a vector that is updated at
          every step from the new word and the previous hidden state —
          so the context is, in principle, the whole history, not a
          fixed window. The <strong>LSTM</strong> (long short-term
          memory, Hochreiter and Schmidhuber, 1997) made this work in
          practice: its gates learn what to keep in the running summary
          and what to throw away, so information can survive many
          steps. By 2014, sequence-to-sequence models — one RNN to read
          the input sentence into a summary vector, another to write
          out the translation — were the state of the art in machine
          translation, and Bahdanau and colleagues added{' '}
          <strong>attention</strong> the same year, letting the decoder
          look back at all the input words instead of only the final
          summary vector.
        </p>
        <p>
          What this unlocked: genuinely variable-length context. For
          the first time a model could, in principle, use something
          said twenty words ago, and translation quality jumped
          because the model no longer had to squeeze a whole sentence
          through a single fixed-size vector.
        </p>
        <p>
          What its limit was: two things, and they are related.
          First, <strong>sequential processing</strong>. An RNN must
          process word 1 before word 2 before word 3; you cannot
          parallelise across the sequence, so training on modern
          hardware (GPUs, which are fast exactly because they do many
          things at once) is throttled by the chain. Second, the{' '}
          <strong>vanishing gradient</strong>. During training, the
          error signal has to travel backwards through the same chain,
          and at each step it gets multiplied by a number typically
          smaller than 1. Multiply a number smaller than 1 by itself
          many times and it shrinks towards zero — so the gradient
          that tells the model how to use something from fifty words
          ago is, by the time it arrives, too faint to learn from.
          The LSTM&apos;s gates slow this decay, but they do not remove
          it: the signal still has to survive the journey step by
          step.
        </p>
        <p>
          Illustrative example: suppose the gradient is multiplied by
          0.9 at each step as it travels backwards. After 10 steps it
          is 0.9&sup1;&#8304; &asymp; 0.35 of its original size; after 50
          steps it is 0.9&sup5;&#8304; &asymp; 0.005 — half a percent.
          That is why long context was hard for RNNs in concrete
          terms: a dependency fifty words long arrives at training
          time as a whisper, and the model mostly learns the short
          dependencies that arrive loud. The demo below lets you feel
          this decay for yourself.
        </p>
        <VanishingGradientDemo />
        <h3>4. The transformer: throw away the chain (2017)</h3>
        <p>
          In 2017, eight researchers at Google published{' '}
          <em>Attention Is All You Need</em> and did something radical:
          they threw out recurrence entirely and built a model from
          attention alone — the <strong>transformer</strong> (Module 3
          covers the mechanism in full). Every position attends
          directly to every other position, in a single step, and all
          positions are processed at the same time.
        </p>
        <p>
          Why it won, in concrete terms, comes down to two numbers.
          First, the <strong>path length</strong> between two words:
          in an RNN, information from a word n positions back has to
          pass through n sequential steps to reach the current word;
          in a transformer it takes one step, because attention
          connects every pair directly. Long-range dependencies stop
          being whispers. Second, <strong>parallelism</strong>: because
          no position waits for another, the whole sequence can be
          processed at once, which is exactly what GPUs are good at —
          so training got dramatically faster per unit of compute, and
          faster training is what made much bigger models affordable.
          The transformer did not win because attention was a new idea
          (Bahdanau had it in 2014); it won because removing the
          sequential chain removed the two bottlenecks at once — the
          vanishing gradient and the inability to parallelise — and
          nothing else was left standing in the way of scale.
        </p>
        <p>
          What its limit was: attention is not free. Every token
          attends to every other token, so the work grows with the
          square of the sequence length — double the context, quadruple
          the attention computation — and the model still has to be
          trained on an enormous amount of text before it is any good.
          The transformer solved the architecture problem; what
          remained was a training and scale problem.
        </p>
        <h3>5. Pretraining and scaling: the GPT lineage (2018&ndash;2020)</h3>
        <p>
          With the architecture settled, the field discovered that the
          simplest training recipe scales further than anyone expected.
          Take a transformer, train it on next-token prediction over a
          huge corpus — that is <strong>pretraining</strong> — and
          capability grows smoothly as you add parameters, data, and
          compute. OpenAI&apos;s GPT series is the cleanest record of
          that arc: GPT-1 in 2018 showed a pretrained transformer
          could be fine-tuned to many tasks; GPT-2 in 2019 showed it
          could generate startlingly coherent text with no
          task-specific training at all; and GPT-3 in 2020, at 175
          billion parameters, showed something stranger —{' '}
          <strong>in-context learning</strong>, where the model picks up
          a new task from a few examples written in the prompt itself,
          with no weight updates. Google&apos;s BERT (2018) proved the
          same pretraining idea in the other direction, reading text
          both ways for understanding tasks. The pattern behind all of
          it — how loss falls predictably as scale rises, and how to
          split a compute budget between model size and data — is the
          scaling-laws story, covered in depth in Module 4; the short
          version is that bigger, trained on more, kept working, long
          past the point where most researchers expected it to stop.
        </p>
        <p>
          What this unlocked: general-purpose models. One pretrained
          model could write, summarise, translate, and answer
          questions, where the previous era needed a separate model
          per task.
        </p>
        <p>
          What its limit was: a pretrained model is a text completer,
          not an assistant. It will happily continue a prompt in any
          direction, including unhelpful or false ones, because
          &ldquo;likely continuation&rdquo; and &ldquo;what the user
          actually wants&rdquo; are different things. Scale alone did
          not close that gap.
        </p>
        <h3>6. Instruction tuning, RLHF, and agents (2022 and after)</h3>
        <p>
          The last step so far was to aim the model at the user rather
          than at the text. <strong>Instruction tuning</strong> —
          fine-tuning on examples of instructions paired with good
          responses — teaches the model the shape of helpfulness.
          Then <strong>RLHF</strong> (reinforcement learning from
          human feedback) goes further: humans rank several of the
          model&apos;s answers, a reward model learns what humans
          prefer, and the language model is tuned to maximise that
          reward (Module 4 covers the training stages). InstructGPT
          (2022) showed the combination makes a model far more useful
          at the same size, and ChatGPT, released in November 2022,
          put that model behind a chat interface — the moment language
          models stopped being a research artefact and became a thing
          ordinary people use every day. From there the story
          continues into Module 6: give the model tools, memory, and a
          loop that lets it plan and act, and the text predictor
          becomes an agent.
        </p>
        <p>
          The through-line of the whole history is that the job never
          changed. Shannon&apos;s n-gram, Bengio&apos;s network, the
          LSTM, the transformer, GPT-3, and the model you chatted with
          this morning are all, at root, predicting the next token
          given the ones before it. What changed, four times, was what
          stood in the way of doing that job well: first sparsity, then
          the inability to generalise between words, then the
          sequential chain, then the gap between predicting text and
          helping a person. Each step is still visible in the models
          we use now — the transformer still predicts one token at a
          time, and the embeddings inside it are the direct descendants
          of Bengio&apos;s 2003 vectors.
        </p>
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>N-gram:</strong> a model that predicts the next word from the previous n&minus;1 words, using only observed counts; a bigram uses one previous word, a trigram two.</li>
            <li><strong>Sparsity:</strong> the problem that the number of possible word sequences grows exponentially with length, so almost every longer sequence has a count of zero in any finite corpus.</li>
            <li><strong>Embedding:</strong> a learned vector of numbers representing a word, such that words used in similar contexts sit near each other; the basis of generalisation in neural models.</li>
            <li><strong>Hidden state:</strong> the running summary vector an RNN updates at each step, carrying information forward through the sequence.</li>
            <li><strong>LSTM:</strong> long short-term memory — an RNN variant whose gates learn what to keep in the hidden state and what to discard, letting information survive many steps.</li>
            <li><strong>Vanishing gradient:</strong> the shrinking of the training signal as it travels backwards through many sequential steps, each multiplying it by a number below 1, so long-range dependencies are barely learned.</li>
            <li><strong>Path length:</strong> the number of steps information must travel between two positions; n steps in an RNN, one step in a transformer&apos;s attention.</li>
            <li><strong>Pretraining:</strong> training a model on next-token prediction over a huge general corpus before any task-specific tuning.</li>
            <li><strong>In-context learning:</strong> a large pretrained model picking up a new task from examples written in the prompt, with no weight updates.</li>
            <li><strong>Instruction tuning:</strong> fine-tuning on instruction/response pairs so the model responds helpfully rather than merely continuing text.</li>
            <li><strong>RLHF:</strong> reinforcement learning from human feedback — tuning the model to maximise a reward model trained on human rankings of its answers.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('next-token')}>Next: 1. Next-token prediction →</button>
          </nav>
        </>
      )}
      {view === 'next-token' && (
        <>
<section className="module" id="next-token">
        <p className="kicker">Module 1</p>
        <h2>Next-token prediction</h2>
        <p>
          A language model defines a probability distribution over the next
          token given everything before it:
        </p>
        <pre className="formula"><code>P(next token | previous tokens)</code></pre>
        <h3>Reading the formula: what is a conditional probability?</h3>
        <p>
          The vertical bar <code>|</code> is read as &ldquo;given&rdquo;. So
          the formula says: <em>the probability of each possible next token,
          given the tokens that came before it</em>. This is a{' '}
          <strong>conditional probability</strong> — a probability that is
          computed <em>after</em> fixing some known context. In general,
          P(A | B) means &ldquo;the probability of A, once we know B
          happened&rdquo;, and it is defined as P(A and B) / P(B): out of
          all the cases where B holds, how often does A hold too?
        </p>
        <p>
          Concretely, the model does not output one answer. For the context
          &ldquo;The capital of France is&rdquo;, it outputs a number for
          every token in its vocabulary — about 100,000 numbers — and those
          numbers sum to 1. The demo below shows the top of that
          distribution: <code> Paris</code> at 0.82, <code> Lyon</code> at
          0.06, <code> Marseille</code> at 0.04, and so on. Each number is
          the model&apos;s estimate of how often that token actually follows
          that context in the text it was trained on.
        </p>
        <h3>How text gets generated</h3>
        <p>
          Generate text by sampling one token from that distribution, appending
          it to the context, and repeating. The model never &ldquo;decides what
          to say&rdquo; in advance — a whole paragraph is hundreds of these
          small, local decisions chained together. Each new token becomes part
          of the context for the next prediction, so an early choice steers
          everything after it: sample <code> Lyon</code> instead of{' '}
          <code> Paris</code> and the rest of the sentence will be about Lyon.
          This chaining is also why a model can drift off-topic over a long
          passage — small errors compound, because the model is always
          conditioning on its own earlier output.
        </p>
        <p>
          Note that <em>sampling</em> is a choice, not a requirement. You can
          also take the single most probable token every time (greedy
          decoding), or reshape the distribution before sampling — that is
          what temperature and top-p do, covered in Module 5. The distribution
          itself is the model&apos;s only output; how you draw from it is a
          separate decision.
        </p>
        <h3>Training: the cross-entropy loss</h3>
        <p>
          Training is fitting that distribution. For each position in the
          training text, the model predicts the actual next token, and the loss
          is the cross-entropy:
        </p>
        <pre className="formula"><code>loss = −log P(actual next token)</code></pre>
        <p>
          Here P(actual next token) is the probability the model assigned to
          the token that <em>really</em> came next in the training text — the
          one true answer out of the whole vocabulary. The loss only looks at
          that one number; it does not care about the probabilities of the
          other ~100,000 tokens except through the fact that they all sum to
          1, so probability spent elsewhere is probability taken away from the
          right answer.
        </p>
        <h3>Why the log, and why the minus sign?</h3>
        <p>
          The <strong>logarithm</strong> does two jobs. First, it turns
          multiplication into addition. The probability of a whole passage is
          the product of the probabilities of each token given the ones before
          it, and products of hundreds of tiny numbers underflow and are hard
          to reason about; logs turn that product into a sum of per-token
          terms, which is exactly what lets training average the loss over
          tokens. Second, the log stretches the scale near zero: the
          difference between probabilities 0.01 and 0.001 matters far more
          than the difference between 0.91 and 0.90, and the log reflects
          that — it is steep near 0 and flat near 1.
        </p>
        <p>
          The <strong>minus sign</strong> is there because log of a
          probability is negative (probabilities are between 0 and 1, and
          log of anything below 1 is negative), and a loss should be a
          positive number that goes <em>down</em> as the model improves.
          With the minus sign, a perfect prediction — probability 1 on the
          true token — gives loss −log(1) = 0, and a terrible prediction
          gives a large positive number. Minimising the loss is exactly the
          same as maximising the probability the model assigns to the real
          text.
        </p>
        <h3>Worked example: what a loss of 2.3 vs 0.5 tells you</h3>
        <p>
          If the model assigns probability 0.9 to the true token, the loss is
          −log(0.9) = 0.11. If it assigns 0.01, the loss is −log(0.01) =
          4.6. Two more reference points, computed the same way: probability
          0.5 gives loss −log(0.5) = 0.69, and probability 0.1 gives loss
          −log(0.1) = 2.30. Notice the asymmetry: going from 0.5 to 0.9
          only buys you 0.58 of loss, but going from 0.1 to 0.01 costs you
          2.3. The loss punishes confident wrongness far more than it
          rewards confident rightness, which is why a trained model is
          reluctant to put nearly all its probability on one token unless
          it is very sure.
        </p>
        <p>
          Illustrative example: suppose the model&apos;s average loss over a
          passage is 2.3. That is the same loss as assigning probability
          0.1 — one in ten — to every true token. Suppose instead the
          average loss is 0.5: that is the same as assigning probability
          about 0.6 to every true token (since −log(0.6) ≈ 0.51). So a
          drop from 2.3 to 0.5 is not a small refinement; it is the
          difference between a model that is usually guessing among many
          plausible continuations and one that usually has the right token
          near the top of its distribution. This is the sense in which the
          loss number is interpretable: it is the average surprise, in
          log-probability units, per token.
        </p>
        <h3>Entropy: the model&apos;s own uncertainty</h3>
        <p>
          <strong>Entropy</strong> is the average of the loss over the
          model&apos;s <em>own</em> distribution, rather than over the true
          tokens. If the model puts probability pᵢ on token i, its entropy is:
        </p>
        <pre className="formula"><code>H = −Σᵢ pᵢ log pᵢ</code></pre>
        <p>
          Here Σᵢ means &ldquo;sum over every token i in the
          vocabulary&rdquo;, and pᵢ log pᵢ is that token&apos;s contribution:
          tokens the model thinks are likely contribute a lot, tokens it
          thinks are impossible contribute almost nothing (because pᵢ is
          near 0). Entropy measures how spread out the distribution is — how
          uncertain the model is <em>before</em> seeing the answer. A
          distribution peaked on one token has entropy near 0 (the model is
          sure); a distribution spread evenly over many tokens has high
          entropy (the model is torn).
        </p>
        <p>
          Illustrative example: a fair coin flip has entropy
          −(0.5·log 0.5 + 0.5·log 0.5) = 0.69. And the demo distribution
          for &ldquo;The capital of France is&rdquo; — Paris 0.82, Lyon
          0.06, Marseille 0.04, the 0.03, France 0.02, a 0.03 — has entropy
          about 0.75, only slightly more than a coin flip, because although
          the model is fairly confident about Paris, the small probabilities
          on the alternatives still add up. Entropy is the yardstick
          cross-entropy is measured against: the cross-entropy loss can
          never go below the entropy of the true distribution, because even
          a perfect model cannot predict what is genuinely unpredictable.
          The gap between the two — how much worse the model does than the
          best possible — is what training is actually closing.
        </p>
        <h3>Perplexity: the loss in human-scale units</h3>
        <p>
          Raw loss values in log units are hard to feel, so the standard
          companion metric is <strong>perplexity</strong>, the exponential of
          the loss:
        </p>
        <pre className="formula"><code>perplexity = exp(loss)</code></pre>
        <p>
          Perplexity answers the question: <em>if the model were choosing
          uniformly at random among some number of equally likely options,
          how many options would that be?</em> A loss of 2.3 gives
          perplexity exp(2.3) ≈ 10 — as if the model were picking at random
          among 10 equally plausible next tokens. A loss of 0.5 gives
          perplexity exp(0.5) ≈ 1.65 — as if it were choosing among fewer
          than two options, i.e. usually nearly certain. A loss of 0.11
          gives perplexity ≈ 1.12: almost no uncertainty at all. Perplexity
          is a more intuitive scale than loss precisely because it converts
          the logarithm back into a count of effective choices — but it is
          the same information, just exponentiated, so a small change in
          loss can be a large change in perplexity.
        </p>
        <p>
          Minimising average loss over trillions of tokens is what forces the model to learn grammar,
          facts, reasoning patterns — anything that helps predict what comes
          next. This is why prediction, seemingly a narrow task, produces
          broad capability: the only way to predict well is to compress a
          model of the world into the weights. To predict that
          &ldquo;Paris&rdquo; follows &ldquo;The capital of France
          is&rdquo;, the model needs a fact; to predict the next line of a
          proof, it needs to track the argument; to predict dialogue, it
          needs a model of what people do next. Every skill the model shows
          is, at root, a compression trick that made the next token easier
          to predict.
        </p>
        <NextTokenExplorer />
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Conditional probability P(A | B):</strong> the probability of A given that B is known; P(A and B) / P(B).</li>
            <li><strong>Token:</strong> the unit the model predicts — a word piece, not a character or a whole word.</li>
            <li><strong>Distribution:</strong> the model&apos;s full set of probabilities over every token in the vocabulary, summing to 1.</li>
            <li><strong>Sampling:</strong> drawing one token at random from the distribution, weighted by its probability.</li>
            <li><strong>Cross-entropy loss:</strong> −log P(actual next token); the model&apos;s surprise at the true token, averaged over training text.</li>
            <li><strong>Entropy:</strong> −Σᵢ pᵢ log pᵢ; the average surprise of the model&apos;s own distribution — its uncertainty before seeing the answer.</li>
            <li><strong>Perplexity:</strong> exp(loss); the loss restated as the effective number of equally likely options the model is choosing among.</li>
            <li><strong>Greedy decoding:</strong> always taking the single most probable token instead of sampling.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
            <button type="button" className="secondary" onClick={() => goTo('history')}>← 0. How we got here</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('tokens')}>Next: 2. Tokens & embeddings →</button>
          </nav>
        </>
      )}
      {view === 'tokens' && (
        <>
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
        <h3>Byte-pair encoding: how the vocabulary is built</h3>
        <p>
          <strong>Byte-pair encoding (BPE)</strong> is a compression
          algorithm turned into a tokenizer. Start with the smallest units
          — individual bytes, or characters — and scan a large training
          corpus counting which adjacent pairs occur most often. Merge the
          most frequent pair into a single new token, then repeat: count
          pairs again, merge the next most frequent, and so on, until the
          vocabulary reaches its target size (roughly 100k tokens). The
          result is a vocabulary shaped by frequency: sequences that occur
          constantly, like <code>the</code> or <code>ing</code>, get merged
          into single tokens early, while rare sequences never get merged
          and stay split into small pieces.
        </p>
        <p>
          That is why <code>unbelievable</code> becomes three tokens. The
          pieces <code>un</code>, <code>believ</code> and{' '}
          <code>able</code> are each frequent on their own — <code>un</code>{' '}
          starts many words, <code>able</code> ends many — so BPE merged
          them into tokens, but the full word <code>unbelievable</code>{' '}
          is too rare to have earned a token of its own. This is a
          deliberate trade-off. Pure characters would make sequences very
          long (a 1,000-word passage is ~5,000 characters); whole words
          would make the vocabulary enormous, because every rare word,
          typo and name would need its own entry, and unseen words would
          have no representation at all. Subword tokens sit in between:
          sequences stay short, the vocabulary stays manageable, and any
          new word can still be represented by falling back to its pieces.
        </p>
        <p>
          Two practical consequences follow. First, token counts, not word
          counts, are what you pay for and what fills the context window:
          ~75 words per 100 tokens in English means a 100,000-token window
          holds roughly 75,000 words, but the ratio is worse for code, for
          languages other than English, and for text full of numbers or
          unusual punctuation, because those split into more pieces. Second,
          the model never sees spelling the way you do — it sees token IDs,
          and a word split across an odd boundary can be genuinely harder
          for it, which is one reason models sometimes stumble on
          arithmetic or on words they have to spell letter by letter.
        </p>
        <h3>Embeddings: a token as a point in space</h3>
        <p>
          Each token ID maps to an <strong>embedding</strong>: a vector of
          hundreds of numbers (the model&apos;s internal coordinates for that
          token). A <strong>vector</strong> here is just an ordered list of
          numbers, and each position in the list is one{' '}
          <strong>dimension</strong> — one axis of the space the token lives
          in. If an embedding has 1,024 dimensions, the token is a point in
          a 1,024-dimensional space, and each of its 1,024 numbers is its
          coordinate along one axis. Small models use a few hundred
          dimensions; large models use several thousand. The dimension is a
          capacity choice: more dimensions mean the model can keep more
          independent facts about a token separate from each other.
        </p>
        <p>
          Embeddings are learned, not hand-designed — tokens that
          appear in similar contexts get pushed to similar vectors. Nobody
          decides that dimension 37 means &ldquo;royalty&rdquo; or that
          dimension 512 means &ldquo;past tense&rdquo;. During training,
          the only pressure on an embedding is the next-token loss from
          Module 1: if two tokens are interchangeable in similar sentences,
          the model does better by giving them similar vectors, because
          similar vectors lead to similar predictions. Meaning emerges as
          geometry. The famous illustration is word arithmetic: in classic
          word embeddings, the vector for <code>king</code> minus the vector
          for <code>man</code> plus the vector for{' '}
          <code>woman</code> lands close to the vector for{' '}
          <code>queen</code> — the direction from <code>man</code> to{' '}
          <code>woman</code> and the direction from <code>king</code> to{' '}
          <code>queen</code> point the same way, because both encode roughly
          the same &ldquo;gender&rdquo; shift. In a modern LLM the
          embeddings are not quite that clean — they are inputs to a deep
          network, not the final representation — but the same principle
          holds: related tokens end up near each other.
        </p>
        <p>
          One subtlety: the embedding table itself is a large part of the
          model. With a vocabulary of ~100k tokens and, say, 4,096
          dimensions per embedding, the table alone is 100,000 × 4,096 ≈
          410 million numbers — a noticeable fraction of a small
          model&apos;s weights, spent just on knowing what each token is.
        </p>
        <h3>Cosine similarity: how alike are two vectors?</h3>
        <p>
          Similarity is measured by cosine similarity:
        </p>
        <pre className="formula"><code>cos(a, b) = (a · b) / (‖a‖ ‖b‖)</code></pre>
        <p>
          Every symbol here has a geometric meaning. The <strong>dot
          product</strong> a · b is the sum of the element-wise products:
          a · b = a₁b₁ + a₂b₂ + … + aₙbₙ, where a₁ is the first coordinate
          of a, a₂ the second, and so on. It is large when the two vectors
          are large <em>and</em> point the same way, because each term
          aᵢbᵢ is positive when aᵢ and bᵢ have the same sign. The{' '}
          <strong>norm</strong> ‖a‖ is the length of the vector: ‖a‖ =
          √(a₁² + a₂² + … + aₙ²), the multi-dimensional version of
          Pythagoras. Dividing the dot product by both norms removes the
          effect of length entirely, leaving only the angle between the
          vectors — that is what &ldquo;cosine&rdquo; means: the formula
          computes cos(θ), where θ is the angle between a and b.
        </p>
        <p>
          A value near 1 means the vectors point the same way (angle near
          0°). A value near 0 means they are at right angles —{' '}
          <strong>orthogonal</strong> — pointing in unrelated directions,
          sharing nothing. A value near −1 means they point in opposite
          directions. So the scale has a direct reading: 1 is identical
          direction, 0 is unrelated, −1 is opposite. The demo below shows
          this on real-ish numbers: the nearest neighbours of{' '}
          <code>king</code> include <code>prince</code> at 0.935 and{' '}
          <code>queen</code> at 0.871, while unrelated words sit much lower.
        </p>
        <h3>Worked example: cosine similarity in 2-D</h3>
        <p>
          Illustrative example: take two 2-dimensional vectors, a = (3, 4)
          and b = (4, 3). The dot product is a · b = 3×4 + 4×3 = 12 + 12
          = 24. Each norm is √(3² + 4²) = √25 = 5. So cos(a, b) = 24 / (5 ×
          5) = 24/25 = 0.96 — the vectors point nearly the same way, which
          you can see: both lean up and to the right, just with their
          coordinates swapped. Contrast that with a = (1, 0) and b = (0,
          1): dot product 1×0 + 0×1 = 0, so cos = 0 — they are at right
          angles, maximally unrelated in this 2-D world. And a = (1, 0)
          against b = (−1, 0) gives cos = −1: exactly opposite directions.
        </p>
        <p>
          The same arithmetic works in 4,096 dimensions — the dot product
          just has 4,096 terms instead of 2 — and the interpretation is
          unchanged: cosine similarity is the cosine of the angle between
          two vectors, whatever the dimension.
        </p>
        <h3>Why cosine, rather than straight-line distance?</h3>
        <p>
          The obvious alternative is <strong>Euclidean distance</strong> —
          the straight-line distance between the two points, √(Σᵢ (aᵢ − bᵢ)²).
          The problem is that Euclidean distance mixes together two
          different things: which direction a vector points, and how long
          it is. Two embeddings can point in exactly the same direction
          (same meaning) but have very different lengths, because vector
          length in a trained model tends to track things like how frequent
          a token is or how confidently the model knows it, not what it
          means. Illustrative example: the vectors (2, 0) and (4, 0) are 2
          units apart by Euclidean distance, yet their cosine similarity is
          1 — they point identically. If you used Euclidean distance, you
          would conclude they are different, when the difference is only
          magnitude. Cosine similarity deliberately throws magnitude away
          and compares direction only, which is the part that carries
          meaning. (Euclidean distance on length-normalised vectors is
          equivalent to cosine similarity, so this is a choice of what to
          measure, not a deep mathematical divide.)
        </p>
        <p>
          This is the same machinery behind semantic search: embed a query and embed
          documents, then return the documents with the highest cosine
          similarity. The query &ldquo;how do I reset my password&rdquo; and
          a help page titled &ldquo;account recovery steps&rdquo; share
          almost no words, but their embeddings point in a similar
          direction because they appear in similar contexts, so cosine
          similarity finds the page that keyword search would miss.
        </p>
        <TokenizerDemo />
        <EmbeddingExplorer />
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Token:</strong> a piece of text from a fixed vocabulary; the unit the model reads and predicts.</li>
            <li><strong>Byte-pair encoding (BPE):</strong> a tokenizer built by repeatedly merging the most frequent adjacent pair of pieces, so common sequences become single tokens.</li>
            <li><strong>Vocabulary:</strong> the fixed set of tokens (roughly 100k) the model knows; every token has an ID.</li>
            <li><strong>Embedding:</strong> the learned vector of numbers a token ID maps to — the token&apos;s coordinates in the model&apos;s internal space.</li>
            <li><strong>Dimension:</strong> one coordinate axis of an embedding; an embedding with 1,024 dimensions is a point in a 1,024-dimensional space.</li>
            <li><strong>Dot product (a · b):</strong> Σᵢ aᵢbᵢ; large when vectors are long and point the same way.</li>
            <li><strong>Norm (‖a‖):</strong> the length of a vector, √(Σᵢ aᵢ²).</li>
            <li><strong>Cosine similarity:</strong> (a · b) / (‖a‖ ‖b‖) = cos(θ); 1 means same direction, 0 unrelated, −1 opposite.</li>
            <li><strong>Orthogonal:</strong> at right angles; cosine similarity 0; the vectors share nothing.</li>
            <li><strong>Semantic search:</strong> retrieving documents by embedding similarity instead of keyword overlap.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
          <button type="button" className="secondary" onClick={() => goTo('next-token')}>← 1. Next-token prediction</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('attention')}>Next: 3. Attention / transformers →</button>
          </nav>
        </>
      )}
      {view === 'attention' && (
        <>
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
          Before the details: the <em>shape</em> of the computation is what
          matters. A transformer block takes a sequence of vectors — one per
          token — and returns a sequence of vectors of the same length.
          Attention is the only step where tokens talk to each other; the
          feed-forward network is the only step where a token is transformed
          on its own. Stacking many blocks alternates the two: mix
          information across positions, then think hard about each position
          separately, then mix again. A typical model stacks dozens of these
          blocks (a small model might have 12, a large one 80 or more), and
          the representation of each token gets richer at every layer.
        </p>
        <h3>Self-attention: queries, keys, and values</h3>
        <p>
          Self-attention, in one head, works like this. Each token produces a
          query (Q), a key (K) and a value (V) — three different linear
          projections of its embedding. A <strong>linear projection</strong>{' '}
          is just a matrix multiplication: the token&apos;s embedding vector x
          is multiplied by a learned weight matrix, so q = W_Q·x, k = W_K·x,
          v = W_V·x, where W_Q, W_K and W_V are three different matrices the
          model learns during training. The same three matrices are applied
          to every token, but because each token&apos;s embedding is
          different, each token gets its own q, k and v.
        </p>
        <p>
          The three roles are a retrieval metaphor, and the metaphor is the
          point. The <strong>query</strong> is what a token is <em>looking
          for</em> — the kind of information it needs from elsewhere in the
          sentence. The <strong>key</strong> is what a token{' '}
          <em>offers</em> — a label describing what information it holds.
          The <strong>value</strong> is the actual content that gets passed
          along if the token is selected. Separating the three is what makes
          attention flexible: a token can advertise one thing (its key),
          carry different content (its value), and ask for something else
          entirely (its query), and training decides what each of those
          should encode. In the sentence &ldquo;The animal did not cross the
          street because it was too tired&rdquo;, the query from{' '}
          <code>it</code> needs to find what <code>it</code> refers to; the
          key from <code>animal</code> advertises &ldquo;I am a noun that
          could be referred to&rdquo;; and the value from{' '}
          <code>animal</code> carries the information about the animal that{' '}
          <code>it</code> then absorbs.
        </p>
        <p>
          Every token&apos;s query is compared
          against every token&apos;s key with a dot product; the scores are
          scaled, soft-maxed into weights, and used to take a weighted average
          of the values:
        </p>
        <pre className="formula"><code>Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V</code></pre>
        <h3>Reading the formula, piece by piece</h3>
        <p>
          <strong>QKᵀ</strong> is the matrix of all pairwise dot products.
          Q is the matrix stacking every token&apos;s query as a row, K the
          matrix stacking every token&apos;s key, and ᵀ means{' '}
          <strong>transpose</strong> — flip rows and columns, so that the
          multiplication lines up. The entry in row i, column j of QKᵀ is
          qᵢ · kⱼ: how well token i&apos;s query matches token j&apos;s key.
          A large positive score means &ldquo;token i should pay attention
          to token j&rdquo;; a negative score means &ldquo;ignore it&rdquo;.
          For a sequence of n tokens this is an n × n matrix — every token
          compared against every token, which is where the quadratic cost
          comes from (see below).
        </p>
        <p>
          <strong>dₖ</strong> is the dimension of the query and key vectors
          — how many numbers each q and k has. In a typical model the
          attention dimension is split across heads, so dₖ might be 64 or
          128 per head. <strong>√dₖ</strong> is the scaling factor, explained
          next.
        </p>
        <p>
          <strong>Softmax</strong> turns a row of raw scores into a row of
          weights that sum to 1. For a row of scores s₁, …, sₙ, the weight
          on position j is:
        </p>
        <pre className="formula"><code>softmax(s)ⱼ = exp(sⱼ) / Σᵢ exp(sᵢ)</code></pre>
        <p>
          The <strong>exp</strong> (exponential, eˣ) does three jobs at
          once. It makes every score positive, so nothing can get a negative
          weight. It exaggerates differences: a score of 5 becomes e⁵ ≈ 148
          while a score of 1 becomes e¹ ≈ 2.7, so the best-matching token
          gets far more weight than a mediocre one — the distribution
          becomes peaked rather than flat. And it is smooth and
          differentiable everywhere, which is what lets gradients flow
          through it during training (a hard &ldquo;pick the max&rdquo;
          would have no gradient at all). The denominator Σᵢ exp(sᵢ) — the
          sum over the whole row — normalises the weights so they sum to
          exactly 1, which is what makes the final step a genuine{' '}
          <em>weighted average</em>: each token&apos;s output is a mix of
          all the tokens&apos; values, weighted by how much attention they
          earned. If <code>it</code> puts weight 0.41 on{' '}
          <code>animal</code> and 0.44 on itself (as in the demo), its new
          representation is 41% the animal&apos;s value, 44% its own value,
          and the rest spread thinly over the other tokens.
        </p>
        <p>
          The final <strong>V</strong> is that weighted average: the
          attention weights multiply the value matrix, so each token&apos;s
          output is the weighted sum of every token&apos;s value vector. Note
          what attention does <em>not</em> do: it never creates new content
          out of nothing. It routes and mixes content that is already there,
          in the values. The transformation of that content happens in the
          feed-forward network, described below.
        </p>
        <h3>Why divide by √dₖ: the scaling that keeps softmax alive</h3>
        <p>
          The <code>√dₖ</code> scaling matters: without it, dot products grow
          with dimension, the softmax saturates, and gradients vanish. Here is
          the arithmetic behind that sentence. Suppose each component of q and
          k is roughly a random number with mean 0 and variance 1 — a
          reasonable picture of vectors early in training. The dot product
          q · k is the sum of dₖ such products, and the variance of a sum of
          independent terms is the sum of the variances, so the dot product
          has variance dₖ and standard deviation √dₖ. For dₖ = 64, the
          scores have standard deviation 8, so typical scores land around
          ±8 and extreme ones around ±20 or more.
        </p>
        <p>
          That is a problem for softmax, because exp exaggerates differences:
          with scores of 16 and 8, the weights are roughly e¹⁶ and e⁸, a ratio
          of e⁸ ≈ 3,000 to 1 — the largest score takes essentially all the
          weight, and every other weight is rounded to ~0. A softmax in that
          regime is <em>saturated</em>: it behaves like a hard maximum, and
          its gradient is nearly zero, because changing a score slightly
          changes nothing — the winner still wins by a landslide. With no
          gradient, the attention weights cannot learn. Dividing by √dₖ
          (8, when dₖ = 64) brings the scores back to standard deviation 1,
          where exp still differentiates between scores but no single score
          dominates by default, and gradients flow. The scaling is not a
          fudge factor; it is the exact factor that cancels the variance
          growth of the dot product.
        </p>
        <h3>Multi-head attention: several retrievals at once</h3>
        <p>
          Multiple heads run in parallel so different heads can specialise —
          one might track syntax, another coreference, another long-range
          topic. Concretely, the model does not run one attention operation
          with big Q, K, V matrices; it runs h smaller ones in parallel,
          each with its own learned projection matrices W_Q, W_K, W_V and its
          own dₖ (typically the full attention dimension divided by h — for
          example, 8 heads of dₖ = 64 each, making a 512-dimensional
          representation). Each head produces its own output vector for each
          token; the h outputs are concatenated and passed through one more
          learned matrix, W_O, which mixes them back down to the model&apos;s
          working dimension.
        </p>
        <p>
          The specialisation is real but should not be over-read. Heads are
          not assigned roles by design — nothing tells head 3 to track
          syntax. The roles emerge from training, and individual heads are
          often messy or redundant; some heads can be removed after training
          with barely any effect. The value of multiple heads is that they
          give the model h independent chances to find a useful pattern of
          attention, rather than betting everything on a single pattern.
        </p>
        <h3>Residual connections and layer normalisation</h3>
        <p>
          Residual connections and layer normalisation wrap both sub-layers
          of every block. A <strong>residual connection</strong> means the
          block&apos;s output is its input plus what the sub-layer computed:
          output = x + Sublayer(x), rather than output = Sublayer(x) alone.
          Two things follow. First, information has a shortcut: the original
          x flows straight through, so a block can only <em>add</em> a
          refinement to a token&apos;s representation, never destroy it —
          and a block that has nothing useful to add can learn to output
          near zero and leave x untouched. Second, and more importantly for
          training, gradients have a shortcut too: during backpropagation
          the gradient flows back along the + path unimpeded, which is what
          makes it possible to train stacks of dozens of blocks at all.
          Without residuals, gradients would have to pass through every
          sub-layer&apos;s weights in turn, shrinking or exploding along
          the way, and deep networks would not train.
        </p>
        <p>
          <strong>Layer normalisation</strong> (LayerNorm) rescales each
          token&apos;s vector so its components have mean 0 and variance 1,
          then applies a learned per-dimension scale γ (gamma) and shift β
          (beta):
        </p>
        <pre className="formula"><code>LayerNorm(x) = γ · (x − μ) / σ + β</code></pre>
        <p>
          Here μ (mu) is the mean of the vector&apos;s components, σ
          (sigma) is their standard deviation, and γ and β are learned
          parameters that let the network undo the normalisation if a
          particular dimension genuinely needs a different scale. The point
          is stability: without normalisation, the size of the activations
          drifts as they pass through layer after layer, and a layer
          receiving inputs ten times larger than it was trained for behaves
          unpredictably. Normalising before each sub-layer keeps every
          layer&apos;s inputs in a consistent range, which lets training
          use larger learning rates and converge far faster. Note the
          normalisation is <em>per token, across its features</em> — each
          token&apos;s own vector is normalised independently — which is
          different from batch normalisation, which normalises across
          examples and is rarely used in transformers.
        </p>
        <h3>The feed-forward network: where the knowledge lives</h3>
        <p>
          The second half of each block is a <strong>feed-forward
          network</strong> (FFN, also called the MLP): two linear layers
          with a non-linear activation in between, applied to each token
          independently — no mixing across positions. Typically the first
          layer expands the dimension by a factor of about 4 (e.g. 512 →
          2,048) and the second contracts it back (2,048 → 512), and the
          activation in the middle (GELU or SwiGLU in modern models) is what
          makes the whole thing non-linear — without it, two linear layers
          would collapse into one. If attention is the routing, the FFN is
          the processing: this is where a token&apos;s representation gets
          transformed based on what attention gathered for it, and it is
          also where most of the model&apos;s parameters live — roughly two
          thirds of the weights in a standard transformer are in the FFNs,
          not in attention. A common mental picture is that the FFN acts as
          a kind of associative memory: the first layer detects patterns in
          the token&apos;s representation, and the second layer writes the
          corresponding update back into it.
        </p>
        <h3>Positional information: RoPE</h3>
        <p>
          Attention itself has no sense of order — shuffle the tokens and the
          attention scores shuffle with them. So positional information is
          added to the embeddings at the input, usually as a rotation of the
          query and key vectors (RoPE) that depends on each token&apos;s
          position. That is what lets the model tell &ldquo;dog bites
          man&rdquo; from &ldquo;man bites dog&rdquo;.
        </p>
        <p>
          <strong>RoPE</strong> (rotary position embedding) works by rotating
          each token&apos;s q and k vectors by an angle proportional to its
          position in the sequence, in a high-dimensional sense: the vector
          is treated as a set of 2-D pairs, and each pair is rotated by a
          different angle, with the angles scaled by position. The key
          property is that the dot product between a rotated query at
          position m and a rotated key at position n depends only on the{' '}
          <em>relative</em> distance m − n, not on the absolute positions —
          because rotating both vectors by their positions is equivalent to
          rotating one by the difference. That is exactly what you want:
          whether two words are adjacent, or five apart, is usually more
          informative than whether they are at positions 3 and 8 or 103 and
          108. Older models added a fixed positional vector to the
          embedding instead; RoPE&apos;s rotation scheme generalises better
          to sequences longer than the ones seen in training, because the
          model never has to interpret an absolute position it has never
          seen — only distances, which stay familiar.
        </p>
        <h3>The cost: O(n²)</h3>
        <p>
          Because every position attends to every other position
          directly, the path length between any two tokens is one step, which
          is why transformers handle long-range dependencies far better than
          recurrent networks. In a recurrent network, information from token
          1 reaches token 100 only by passing through 99 intermediate steps,
          and it degrades at each one; in a transformer, token 100 attends
          to token 1 directly. The price is quadratic cost in sequence length:
          attention over n tokens is O(n²).
        </p>
        <p>
          <strong>O(n²)</strong> — &ldquo;big-O of n squared&rdquo; — means
          the work grows with the square of the sequence length n, because
          the QKᵀ matrix has n² entries: every token compared against every
          token. Illustrative example: for n = 4,096 tokens, that is
          4,096² = 16,777,216 scores — per head, per layer — and for n =
          100,000 tokens it is 10¹⁰ scores. Doubling the context length
          quadruples the attention work, and the memory for storing those
          scores grows the same way. This is the fundamental reason long
          contexts are expensive, and why so much engineering — sparse
          attention, sliding windows, linear-attention alternatives, and the
          KV cache in Module 5 — exists to get around the quadratic term.
          The saving grace is that the n² operations are independent of each
          other, so they parallelise beautifully on a GPU; the cost is real,
          but it is the kind of cost hardware is good at.
        </p>
        <TransformerDiagram />
        <AttentionExplorer />
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Transformer block:</strong> one repeated unit of the model: multi-head self-attention, then a feed-forward network, each wrapped in a residual connection and layer normalisation.</li>
            <li><strong>Query (Q):</strong> what a token is looking for; q = W_Q·x, a learned linear projection of its embedding.</li>
            <li><strong>Key (K):</strong> what a token offers; k = W_K·x. Attention scores are query–key dot products.</li>
            <li><strong>Value (V):</strong> the content a token contributes; v = W_V·x. The output is a weighted average of values.</li>
            <li><strong>Linear projection:</strong> multiplying a vector by a learned weight matrix; how q, k and v are produced.</li>
            <li><strong>Softmax:</strong> exp(sⱼ) / Σᵢ exp(sᵢ); turns raw scores into weights summing to 1.</li>
            <li><strong>Scaled dot-product attention:</strong> softmax(QKᵀ / √dₖ)V; the core attention formula.</li>
            <li><strong>dₖ:</strong> the dimension of the query/key vectors; the √dₖ scaling keeps dot products at unit scale so softmax does not saturate.</li>
            <li><strong>Multi-head attention:</strong> several attention operations in parallel with different projections, concatenated and mixed by W_O.</li>
            <li><strong>Residual connection:</strong> output = x + Sublayer(x); lets information and gradients bypass each sub-layer.</li>
            <li><strong>Layer normalisation:</strong> rescaling each token&apos;s vector to mean 0, variance 1 (then a learned γ, β), for stable training.</li>
            <li><strong>Feed-forward network (FFN):</strong> two per-token linear layers with a non-linearity between; where most parameters live.</li>
            <li><strong>RoPE:</strong> rotary position embedding; rotates q and k by position, so attention depends on relative distance.</li>
            <li><strong>O(n²):</strong> cost growing with the square of sequence length, because every token attends to every token.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
          <button type="button" className="secondary" onClick={() => goTo('tokens')}>← 2. Tokens & embeddings</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('training')}>Next: 4. Training stages →</button>
          </nav>
        </>
      )}
      {view === 'training' && (
        <>
<section className="module" id="training">
        <p className="kicker">Module 4</p>
        <h2>Training stages</h2>
        <h3>1. Pretraining</h3>
        <p>
          Train on trillions of tokens of web text, books and code with the
          next-token loss from Module 1. This is where almost all capability comes
          from, and almost all the compute goes. The model learns language,
          facts and patterns — but it is a document-completer, not an
          assistant: ask it a question and it may continue with more
          questions instead of answering.
        </p>
        <p>
          It is worth being explicit about what &ldquo;trillions of
          tokens&rdquo; means for the training setup. The model sees the
          text in order, one position at a time, and at every position it is
          asked to predict the next token. A single training example — a
          chunk of a few thousand tokens — therefore supplies a few thousand
          loss terms at once, one per position. That density of signal is
          why pretraining is so data-efficient per byte of text: nothing is
          wasted, because every token is both context and a test. But the
          model is also learning whatever the data contains, including its
          biases, its errors and its style — pretraining has no notion of
          what is true or desirable, only of what is frequent. The two
          stages that follow exist to fix exactly that: to shape the raw
          capability into a useful assistant.
        </p>
        <h3>2. Supervised fine-tuning (SFT)</h3>
        <p>
          Fine-tune on curated examples of the desired behaviour — thousands
          to hundreds of thousands of instruction/response pairs. The loss is
          the same next-token loss, but now only on the assistant&apos;s
          replies. This teaches format and style (answer the question, be
          helpful, use the requested format) rather than new knowledge.
        </p>
        <p>
          The &ldquo;only on the assistant&apos;s replies&rdquo; detail is
          the whole trick, and it is implemented by <strong>masking</strong>:{' '}
          the loss is computed at every position as usual, but positions
          inside the user&apos;s prompt and the system instructions
          contribute zero — their loss terms are multiplied by 0, so no
          gradient flows from them. The model still <em>reads</em> the
          prompt (it has to, to predict the reply), but it is only graded on
          what it generates. If the loss were computed on the prompt too, the
          model would spend its capacity learning to imitate user questions
          instead of answers.
        </p>
        <p>
          Two consequences are worth internalising. First, SFT mostly teaches
          the model <em>which</em> of the behaviours it already learned in
          pretraining to use — the knowledge was already in the weights, and
          SFT is largely teaching it to surface that knowledge in the form
          of an answer. That is why a few thousand good examples can change
          behaviour dramatically: the model is not learning facts from them,
          it is learning a format. Second, SFT cannot reliably teach facts
          the model never saw in pretraining; a fine-tuning set that asserts
          false facts will mostly teach the model to assert things
          confidently, which is worse than not knowing. Data quality matters
          far more than quantity here — a few thousand carefully written
          examples beat a million sloppy ones.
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
        <h4>The reward model</h4>
        <p>
          A <strong>reward model</strong> is a second model — usually the SFT
          model itself with its output head replaced by a single number —
          trained to score responses the way humans would. The training data
          is <strong>preference pairs</strong>: a prompt, two responses the
          model generated for it, and a human judgement of which is better.
          The reward model is trained so that it assigns a higher score to
          the preferred response than to the rejected one. Note what it
          learns: not &ldquo;is this response good in the abstract&rdquo;,
          but &ldquo;given two responses, which would a human prefer&rdquo;.
          It is a model of human preference, with all the noise and
          inconsistency that implies — different annotators disagree, and the
          reward model inherits their disagreements as well as their
          judgements.
        </p>
        <h4>PPO and the KL penalty</h4>
        <p>
          Once the reward model exists, the language model is tuned to
          maximise the reward it predicts. <strong>PPO</strong> (proximal
          policy optimisation) is the reinforcement-learning algorithm
          usually used for this step. &ldquo;Policy&rdquo; is RL jargon for
          the thing being optimised — here, the language model itself, which
          is a policy that chooses tokens. PPO works by generating responses,
          scoring them with the reward model, and nudging the language
          model&apos;s weights to make high-reward responses more likely.
          The &ldquo;proximal&rdquo; part is a <strong>clipping</strong>{' '}
          mechanism: each update is limited so the model&apos;s probabilities
          cannot change too much in a single step. Without clipping, a
          single batch of unusually high rewards could yank the weights far
          enough to wreck the model; clipping keeps every step small and
          keeps training stable. In practice, RLHF is finicky and expensive
          — it needs the language model, the reward model and a copy of the
          SFT model all in memory at once — which is one reason simpler
          alternatives have become popular.
        </p>
        <p>
          The penalty for drifting from the SFT model is the{' '}
          <strong>KL-divergence penalty</strong>. The{' '}
          <strong>KL divergence</strong> (Kullback–Leibler divergence)
          measures how different two probability distributions are:
        </p>
        <pre className="formula"><code>D_KL(P ‖ Q) = Σₓ P(x) · log(P(x) / Q(x))</code></pre>
        <p>
          Here P and Q are two distributions over the same outcomes x, and
          Σₓ means &ldquo;sum over all outcomes&rdquo;. The term
          log(P(x)/Q(x)) is positive when P puts more probability on x than
          Q does, negative when it puts less; weighting by P(x) and summing
          gives a single number that is 0 when P and Q are identical and
          grows as they diverge. (It is not symmetric — D_KL(P ‖ Q) is not
          the same as D_KL(Q ‖ P) — so it is a divergence, not a distance.)
          In RLHF, P is the current model&apos;s distribution over next
          tokens and Q is the SFT model&apos;s distribution, and a term
          proportional to D_KL is subtracted from the reward. The effect is
          a leash: the model may chase reward, but every step away from the
          SFT model&apos;s behaviour costs it. Without the leash, the model
          learns to exploit quirks of the reward model — producing text the
          reward model happens to score highly but humans would find bizarre
          or broken, a failure called <strong>reward hacking</strong>. The
          KL penalty is what keeps the optimisation honest.
        </p>
        <h4>DPO: skipping the reward model</h4>
        <p>
          <strong>DPO</strong> (direct preference optimisation) observes
          that the reward model and the RL step can be collapsed into one.
          Instead of training a reward model and then optimising against it,
          DPO optimises the language model directly on the preference pairs,
          using a loss that pushes up the probability of the preferred
          response y_w and pushes down the probability of the rejected
          response y_l, relative to a frozen reference model π_ref (usually
          the SFT model):
        </p>
        <pre className="formula"><code>L_DPO = −log σ(β · [log(π(y_w) / π_ref(y_w)) − log(π(y_l) / π_ref(y_l))])</code></pre>
        <p>
          Reading it: π(y) is the probability the current model assigns to
          response y, and π_ref(y) is the probability the frozen reference
          model assigns to it, so log(π(y)/π_ref(y)) is how much more (or
          less) the current model likes y than the reference did. The
          bracketed difference is how much more the model prefers the good
          response over the bad one, relative to the reference. <strong>σ</strong>{' '}
          is the <strong>sigmoid</strong> function, σ(z) = 1 / (1 + e^(−z)),
          which squashes any number into the range 0 to 1: it is near 1 when
          the bracket is large and positive (the model already prefers the
          good response), near 0.5 when the bracket is 0 (no preference),
          and near 0 when it is negative. <strong>β</strong> (beta) is a
          temperature-like parameter controlling how strongly the model is
          pushed: larger β means sharper, more aggressive preference
          updates. And the outer −log is the same trick as the cross-entropy
          loss in Module 1: when σ is near 1 (the model already prefers the
          right response), the loss is near 0; when σ is near 0, the loss is
          large. DPO is simpler and more stable than PPO — no reward model,
          no RL loop — at the cost of being a more direct, less flexible
          optimisation. The KL leash is still there, implicitly: the loss
          is written in terms of ratios to the reference model, so drifting
          far from it is penalised by construction.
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
        <h3>Reading the update rule: every symbol</h3>
        <p>
          <strong>θ (theta)</strong> is a single symbol for <em>all</em> the
          model&apos;s parameters at once — every weight matrix, every bias,
          every embedding, flattened into one enormous vector. For a 7B
          model, θ has 7 billion components. The update rule is written as
          one equation, but it is really 7 billion equations, one per
          weight, all executed simultaneously.
        </p>
        <p>
          <strong>L(θ)</strong> is the loss as a function of the weights: feed
          a batch of text through the model with weights θ, compute the
          average next-token loss, and that number is L(θ). Change the
          weights, and the loss changes. Training is the search for the θ
          that makes L as small as possible.
        </p>
        <p>
          <strong>∇L(θ) (nabla L)</strong> is the <strong>gradient</strong>:
          the vector of partial derivatives of the loss with respect to
          every weight. Its i-th component, ∂L/∂θᵢ, answers the question
          &ldquo;if I increase weight i by a tiny amount, how much does the
          loss change?&rdquo; — positive means the loss goes up, negative
          means it goes down. The gradient as a whole points in the
          direction of <em>steepest increase</em> of the loss, which is why
          the update <em>subtracts</em> it: θ − η·∇L(θ) steps downhill.
          The gradient is not a direction anyone chose; it is a fact about
          the loss surface at the current weights, computed from the data.
        </p>
        <p>
          <strong>η (eta)</strong>, the <strong>learning rate</strong>, is
          the step size: how far to move along the downhill direction in one
          update. It is a number you choose, not one the model learns, and
          it is the single most consequential hyperparameter in training
          (see the trade-offs below).
        </p>
        <p>
          The <strong>←</strong> means assignment: the new θ replaces the
          old θ, and the process repeats — typically hundreds of thousands
          of times over a training run. Each step is tiny, but the steps
          accumulate: a model that starts with random weights and takes a
          few hundred thousand small downhill steps ends up at weights that
          predict text well.
        </p>
        <h3>Backpropagation and the chain rule</h3>
        <p>
          The gradient is computed by <strong>backpropagation</strong>, which
          is the <strong>chain rule</strong> of calculus applied layer by
          layer, from the loss backwards through the network. The chain rule
          says that if a quantity depends on another through an intermediate
          step, their rates of change multiply:
        </p>
        <pre className="formula"><code>dL/dw = (dL/dy) · (dy/dw)</code></pre>
        <p>
          If the loss L depends on an activation y, and y depends on a
          weight w, then the effect of w on L is the effect of w on y times
          the effect of y on L. Illustrative example: if y = 3w and L = y²,
          then dy/dw = 3 and dL/dy = 2y, so dL/dw = 2y · 3 = 6y — a change
          in w is amplified by 3 on its way to y, and then by 2y on its way
          to the loss. In a transformer, the chain has dozens of links — the
          loss depends on the final layer, which depends on the layer below,
          and so on down to the embedding — and backpropagation walks the
          chain backwards, reusing each link&apos;s derivative, so the full
          gradient over billions of weights costs about the same as one
          forward pass times a small constant (roughly twice the forward
          cost). That efficiency is what makes training billion-parameter
          models possible at all: computing the gradient naively, weight by
          weight, would be billions of times more expensive.
        </p>
        <p>
          The &ldquo;blame&rdquo; framing in the original text is worth
          keeping precisely: each weight&apos;s gradient is literally its
          share of responsibility for the loss on this batch. A weight whose
          gradient is large and positive was pushing the loss up, and gets
          decreased; a weight whose gradient is near zero barely mattered,
          and barely moves.
        </p>
        <h3>Adam: the optimiser everyone actually uses</h3>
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
        <p>
          The mechanics, per parameter, at step t, where g_t is the gradient
          on the current batch:
        </p>
        <pre className="formula"><code>mₜ = β₁·mₜ₋₁ + (1 − β₁)·gₜ        (first moment — momentum)
vₜ = β₂·vₜ₋₁ + (1 − β₂)·gₜ²       (second moment — scale)
θ ← θ − η · m̂_t / (√v̂_t + ε)</code></pre>
        <p>
          The <strong>first moment</strong> m_t is a running average of the
          gradients themselves — a kind of momentum. If the gradient has
          been pointing in the same direction for many steps, m_t builds up
          in that direction and the update keeps moving steadily through
          noisy batches, the way a heavy ball keeps rolling through small
          bumps. If the gradient keeps flipping sign, the average cancels
          out and the update shrinks. β₁ (beta-one, usually 0.9) controls
          the memory: m_t is roughly the average of the last ~10 gradients.
        </p>
        <p>
          The <strong>second moment</strong> v_t is a running average of the{' '}
          <em>squared</em> gradients — a measure of how large the gradients
          for this parameter typically are. Dividing by √v̂_t is what makes
          the step size adaptive <em>per parameter</em>: a parameter whose
          gradients have been large gets its update scaled down, and a
          parameter whose gradients have been tiny gets its update scaled
          up. The net effect is that every parameter moves by roughly η per
          step regardless of the natural scale of its gradients — which
          matters because different layers and different parameter types
          have gradients on wildly different scales. β₂ (beta-two, usually
          0.999) gives v_t a much longer memory, roughly the last ~1,000
          gradients. The hats on m̂_t and v̂_t are a <strong>bias
          correction</strong>: both averages start at zero, so early in
          training they underestimate the true averages, and the correction
          divides out that start-up bias. <strong>ε</strong> (epsilon, a tiny
          number like 10⁻⁸) is just there to avoid dividing by zero.
        </p>
        <p>
          So Adam&apos;s update for each weight is: the smoothed direction
          (momentum), divided by the smoothed scale of past gradients, times
          the learning rate. It is still gradient descent — it still moves
          downhill — but the downhill direction is denoised and the step size
          is normalised per parameter, which is why it works well across
          models and problems with very little tuning. The price is memory:
          Adam stores two extra numbers per parameter (m and v), so for a
          7B model in FP32 that is 7B × 4 bytes × 2 ≈ 56 GB of optimiser
          state, on top of the weights themselves — one reason large-model
          training needs so much GPU memory.
        </p>
        <h3>Learning rate and batch size: the two trade-offs</h3>
        <p>
          A learning rate too high overshoots and the loss diverges: the
          step is so large that it jumps past the bottom of the valley and
          lands higher up the other side, then jumps back even further, and
          the loss grows instead of shrinking. Too low and training crawls:
          each step barely moves the weights, and the run finishes before the
          model has learned anything. In practice the learning rate is not
          held constant — it is <strong>warmed up</strong> from near zero
          over the first few thousand steps (so the early, noisy gradients
          do not throw the model around) and then <strong>decayed</strong>{' '}
          toward zero by the end of training (so the final steps settle
          gently into the minimum instead of bouncing around it).
        </p>
        <p>
          A larger batch gives a cleaner gradient estimate and uses the
          hardware better, but with diminishing returns — beyond a point you are just burning compute
          for a slightly less noisy step. The <strong>batch</strong> is the
          number of training examples processed before each weight update,
          and the gradient used for the update is the average over the
          batch. Averaging over more examples averages out the noise in
          individual examples, so the gradient direction is more accurate —
          but the noise falls only as the square root of the batch size, so
          doubling the batch only cuts the noise by ~30%, while doubling the
          compute per step. There is a sweet spot: big enough to keep the
          GPUs busy and the gradient stable, small enough that the compute
          is buying real progress rather than marginal noise reduction.
          Modern LLM pretraining uses very large batches — millions of tokens
          per step — because at that scale the hardware efficiency wins.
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
        <p>
          Reading the formula: <strong>~</strong> means &ldquo;scales as&rdquo;
          or &ldquo;is proportional to&rdquo; — the loss is not exactly equal
          to C^(−α), but it follows that shape once a constant factor is
          allowed for. <strong>C</strong> is the total training compute,
          usually measured in <strong>FLOPs</strong> (floating-point
          operations — one multiply-add counts as two FLOPs; see below).
          <strong>α (alpha)</strong> is the exponent, a small positive
          number: the smaller α, the more slowly loss falls as you spend
          compute. Illustrative example: if α were 0.05, doubling the compute
          would multiply the loss by 2^(−0.05) ≈ 0.966 — a reduction of only
          about 3%. That is the sting of the power law: every doubling buys
          less than the last, and the curve never bends upward into a sudden
          breakthrough. It is also what makes the law useful for planning:
          plotted on log–log axes, a power law is a straight line, so you can
          fit the line on small, cheap runs and extrapolate to predict the
          loss of a run a hundred times larger — and the prediction is
          usually close. That predictability is why labs can budget frontier
          training runs in advance instead of gambling.
        </p>
        <p>
          <strong>Chinchilla</strong> is the name of the 2022 paper (and the
          70B-parameter model in it) that corrected an earlier mistake about
          how to split a compute budget between model size and data. The
          earlier belief, from GPT-3-era practice, was that bigger models
          were the main lever, so models were trained on relatively little
          data for their size. Chinchilla showed the compute-optimal split
          is roughly balanced — about 20 training tokens per parameter — and
          demonstrated it by training a 70B model on 1.4 trillion tokens,
          which outperformed the 280B-parameter Gopher model trained on only
          300B tokens, using roughly the same total compute. The lesson is
          not that small models are better; it is that an undertrained big
          model is a waste of compute, and the same budget spent on more data
          for a smaller model buys more capability. This is also why modern
          models are trained on far more tokens than the Chinchilla optimum
          would strictly require: the optimum is about training cost, but a
          smaller model that was trained longer is also cheaper to serve at
          inference time, so labs deliberately overtrain.
        </p>
        <p>
          <strong>FLOPs</strong> deserve a concrete formula, because
          &ldquo;compute&rdquo; is otherwise vague. The standard estimate
          for training a transformer is about 6 FLOPs per parameter per
          token:
        </p>
        <pre className="formula"><code>training FLOPs ≈ 6 · N · D</code></pre>
        <p>
          Here N is the number of parameters and D is the number of training
          tokens. The 6 comes from the forward and backward passes: one
          forward pass costs about 2 FLOPs per parameter per token (each
          weight is used once in a multiply and once in an add), and the
          backward pass costs about twice the forward pass — 4 FLOPs per
          parameter per token — because it computes gradients both for the
          weights and for the activations. 2 + 4 = 6. Illustrative example: a
          7B-parameter model trained on 1 trillion tokens costs about 6 ×
          7×10⁹ × 10¹² = 4.2×10²² FLOPs. That number is also the bridge to
          the dollar figure: divide total FLOPs by the FLOPs per second a
          GPU delivers, multiply by the rental cost per GPU-hour, and you
          get the training bill — which is how &ldquo;tens of millions of
          dollars of GPU time&rdquo; is arrived at, not guessed.
        </p>
        <LossCurve />
        <p>
          The key mental model: pretraining builds capability, SFT teaches
          the interface, RLHF aligns the behaviour. Most failures people
          blame on &ldquo;the model&rdquo; are failures at one of these three
          layers.
        </p>
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Pretraining:</strong> training on trillions of tokens of raw text with the next-token loss; where almost all capability comes from.</li>
            <li><strong>SFT (supervised fine-tuning):</strong> fine-tuning on instruction/response pairs, with loss only on the assistant&apos;s replies (masking), teaching format and style.</li>
            <li><strong>Masking:</strong> zeroing out the loss on prompt tokens so the model is graded only on what it generates.</li>
            <li><strong>RLHF:</strong> reinforcement learning from human feedback; tuning the model to maximise a learned reward, with a KL leash to the SFT model.</li>
            <li><strong>Reward model:</strong> a model trained on human preference pairs to score responses the way humans would.</li>
            <li><strong>Preference pair:</strong> a prompt with two responses and a human judgement of which is better.</li>
            <li><strong>PPO:</strong> proximal policy optimisation; the RL algorithm used in RLHF, with clipping to keep each update small.</li>
            <li><strong>KL divergence:</strong> D_KL(P ‖ Q) = Σₓ P(x) log(P(x)/Q(x)); how far distribution P has drifted from Q; used as the penalty keeping RLHF near the SFT model.</li>
            <li><strong>Reward hacking:</strong> exploiting quirks of the reward model to score highly with text humans would reject.</li>
            <li><strong>DPO:</strong> direct preference optimisation; optimises directly on preference pairs against a frozen reference model, no separate reward model or RL loop.</li>
            <li><strong>Sigmoid (σ):</strong> σ(z) = 1/(1 + e^(−z)); squashes any number into 0–1.</li>
            <li><strong>Gradient descent:</strong> θ ← θ − η·∇L(θ); step the weights downhill on the loss.</li>
            <li><strong>Gradient (∇L):</strong> the vector of partial derivatives; points in the direction of steepest increase of the loss.</li>
            <li><strong>Learning rate (η):</strong> the step size of each update; too high diverges, too low crawls.</li>
            <li><strong>Backpropagation:</strong> computing the gradient by applying the chain rule backwards through the network, layer by layer.</li>
            <li><strong>Chain rule:</strong> dL/dw = (dL/dy)·(dy/dw); rates of change multiply along a chain of dependencies.</li>
            <li><strong>Adam:</strong> the standard optimiser; per-parameter adaptive step sizes from running averages of gradients (first moment, momentum) and squared gradients (second moment).</li>
            <li><strong>Batch:</strong> the examples processed before each weight update; larger batches give cleaner, less noisy gradients with diminishing returns.</li>
            <li><strong>Scaling law:</strong> L ~ C^(−α); loss falls as a power law in training compute, with diminishing returns per doubling.</li>
            <li><strong>Chinchilla:</strong> the finding that model size and training data should scale together (~20 tokens per parameter); an undertrained big model wastes compute.</li>
            <li><strong>FLOPs:</strong> floating-point operations; training costs ≈ 6·N·D (2 forward, 4 backward per parameter per token).</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
          <button type="button" className="secondary" onClick={() => goTo('attention')}>← 3. Attention / transformers</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('inference')}>Next: 5. Inference →</button>
          </nav>
        </>
      )}
      {view === 'inference' && (
        <>
<section className="module" id="inference">
        <p className="kicker">Module 5</p>
        <h2>Inference</h2>
        <p>
          Training builds the model; <strong>inference</strong> is running it.
          At inference time the model takes a prompt, does one forward pass
          through its weights, and outputs a probability distribution over
          what token could come next. It then picks one token from that
          distribution, appends it to the context, and repeats. Nothing is
          learned during inference — the weights are frozen — so every
          quirk of the output comes from the distribution the model
          produces and the rule you use to sample from it.
        </p>
        <h3>Logits: raw scores, not probabilities</h3>
        <p>
          At inference time the model computes <strong>logits</strong> — one
          raw score per vocabulary token. A logit is an unnormalised score:
          a real number, positive or negative, with no fixed scale and no
          requirement to sum to anything. It is the model&apos;s last layer
          saying, in effect, &ldquo;given everything so far, this token
          looks this good as the next one.&rdquo; A logit of 3.2 does not
          mean &ldquo;3.2 of something&rdquo; and it is not a probability;
          only the <em>differences</em> between logits matter, because what
          happens next is that they are all passed through a softmax, which
          turns relative scores into numbers that sum to 1. A token with a
          logit 2 points above another is exp(2) &asymp; 7.4 times as likely
          as that other token, whatever the absolute values are — add 10 to
          every logit and the probabilities do not change at all.
        </p>
        <p>
          The conversion from logits to probabilities is a
          temperature-scaled softmax:
        </p>
        <pre className="formula"><code>P(tokenᵢ) = exp(logitᵢ / T) / Σⱼ exp(logitⱼ / T)</code></pre>
        <p>
          Read it piece by piece. The subscript <code>i</code> picks out one
          particular token — the one whose probability you are computing.
          <code>logitᵢ</code> is that token&apos;s raw score.
          <code>T</code> is the <strong>temperature</strong>, a number you
          choose at inference time (it is not learned, and it is not part of
          the model). <code>exp(x)</code> is e<sup>x</sup>; exponentiating
          turns possibly-negative logits into positive numbers, and it
          exaggerates differences — a logit gap of 1 becomes a factor of
          e &asymp; 2.72, a gap of 3 becomes a factor of about 20. The
          denominator, <code>Σⱼ exp(logitⱼ / T)</code>, is the sum of those
          exponentiated scores over <em>every</em> token <code>j</code> in
          the vocabulary — the normaliser that forces all the probabilities
          to add up to 1. In plain language: each token&apos;s probability
          is its exponentiated, temperature-scaled score divided by the
          total of all such scores. The token with the highest logit always
          gets the highest probability, but how much higher depends on the
          gaps and on T.
        </p>
        <h3>What temperature actually does</h3>
        <p>
          Dividing by T before exponentiating stretches or squeezes the gaps
          between logits. <strong>T &lt; 1 sharpens the distribution</strong>
          (more deterministic, more repetitive): the gaps get bigger, so the
          top token dominates. <strong>T &gt; 1 flattens it</strong> (more
          surprising, more errors): the gaps shrink, so unlikely tokens get
          a real chance. <strong>T = 1</strong> leaves the model&apos;s
          distribution exactly as trained. <strong>T = 0</strong> is a
          limiting case, not a division by zero — it means
          <strong>greedy decoding</strong>: always take the single top
          token, no sampling at all. Greedy decoding is fully deterministic:
          the same prompt always gives the same output, which is what you
          want for factual lookups or tests, but it is also the most
          repetitive mode, because the model can fall into loops — once it
          has produced a phrase it likes, the same phrase stays the most
          probable continuation.
        </p>
        <p>
          Illustrative example — the same three logits from the temperature
          demo (Paris 3.2, Lyon 1.1, Marseille 0.6), restricted to just
          these three tokens so the arithmetic is checkable:
        </p>
        <ul>
          <li>At <strong>T = 1.0</strong>: exp(3.2) &asymp; 24.53, exp(1.1) &asymp; 3.00, exp(0.6) &asymp; 1.82; total &asymp; 29.36. So P(Paris) &asymp; 0.836, P(Lyon) &asymp; 0.102, P(Marseille) &asymp; 0.062.</li>
          <li>At <strong>T = 0.7</strong>: the logits are divided by 0.7 first — 4.57, 1.57, 0.86 — and exponentiating gives &asymp; 96.9, 4.8, 2.4; total &asymp; 103.9. So P(Paris) &asymp; 0.931, P(Lyon) &asymp; 0.046, P(Marseille) &asymp; 0.023. Paris went from 84% to 93%: cooler temperature concentrates probability on the leader.</li>
          <li>At <strong>T = 1.5</strong>: the scaled logits are 2.13, 0.73, 0.40; exponentiated &asymp; 8.4, 2.1, 1.5; total &asymp; 12.0. So P(Paris) &asymp; 0.703, P(Lyon) &asymp; 0.173, P(Marseille) &asymp; 0.124. Paris fell to 70% and the runners-up nearly tripled: hotter temperature spreads probability around.</li>
        </ul>
        <p>
          Notice what temperature does <em>not</em> do: it never changes the
          ranking. Paris is the top token at every temperature. Temperature
          only changes how much of the probability mass the leader keeps
          versus how much leaks to the rest. That is why temperature is a
          knob on randomness, not a knob on knowledge — it cannot make the
          model prefer a token it scored low, it can only make low-scored
          tokens more likely to be drawn by chance.
        </p>
        <h3>Top-p (nucleus) sampling: cutting off the tail</h3>
        <p>
          Temperature reshapes the whole distribution, including its long
          tail of implausible tokens. <strong>Top-p sampling</strong>, also
          called <strong>nucleus sampling</strong>, does something different:
          it truncates the tail. Sort the tokens by probability, highest
          first, and walk down the list adding up probabilities until the
          running total reaches <code>p</code>. Keep that smallest set of
          tokens whose cumulative probability reaches <code>p</code> — that
          set is the &ldquo;nucleus&rdquo; — throw away everything else, and
          sample only within the kept set (renormalising their probabilities
          so they sum to 1 again). The parameter <code>p</code> is a
          probability mass, typically 0.9 or 0.95, not a count of tokens.
        </p>
        <p>
          Illustrative example: suppose the sorted probabilities are 0.50,
          0.25, 0.15, 0.07, 0.03. The cumulative totals are 0.50, then 0.75,
          then 0.90, then 0.97, then 1.00. With <strong>p = 0.9</strong>,
          you stop as soon as the total reaches 0.90 — after the third
          token — so you keep only the top three tokens (0.50, 0.25, 0.15)
          and discard the 0.07 and 0.03 tokens entirely, even though a hot
          temperature might otherwise have let them through. Renormalised,
          the kept tokens become roughly 0.56, 0.28 and 0.17. With
          <strong>p = 0.95</strong>, the total does not reach 0.95 until the
          fourth token (0.97), so you keep four tokens and discard only the
          last one. The key property is that the nucleus adapts to the
          model&apos;s confidence: when the model is sure, the top one or
          two tokens already hold 0.9 of the mass and the nucleus is tiny;
          when it is unsure, the mass is spread out and the nucleus is
          large. That is the advantage over top-k sampling, which keeps a
          fixed number of tokens regardless of how confident the model is.
          Temperature and top-p are usually combined: temperature reshapes
          the probabilities first, then top-p cuts the tail of the reshaped
          distribution.
        </p>
        <h3>Hallucination, and what temperature can and cannot do about it</h3>
        <p>
          <strong>Hallucination</strong> is not a bug in the sampling code —
          it is the model doing exactly what it was trained to do: producing
          plausible-sounding text. When the training data does not contain
          the answer, the most probable continuation can still be confidently
          wrong. The model has no internal &ldquo;I don&apos;t know&rdquo;
          signal wired into next-token prediction; a fluent, specific, wrong
          answer can have a higher probability than a hedged, correct one,
          because fluency and specificity are exactly what the training loss
          rewarded. Lower temperature reduces hallucination, because it
          concentrates sampling on the top token — the model&apos;s best
          guess — and stops the sampler wandering into the low-probability
          tail where invented names, dates and citations live. But it does
          not remove hallucination, for a simple reason: if the top token
          itself is wrong — if the model&apos;s best guess is a confident
          fabrication — then greedy decoding at T = 0 will produce that
          fabrication every single time. Temperature controls which token you
          draw from the distribution; it cannot fix a distribution that puts
          its mass on the wrong answer. The real fixes are outside sampling:
          give the model the facts in the prompt (retrieval, Module 6),
          or verify the output against a source or a tool (Module 7).
        </p>
        <h3>Context windows and why long contexts are expensive twice over</h3>
        <p>
          <strong>Context windows</strong> are the model&apos;s working
          memory: every token of the conversation so far is re-processed on
          every generation step, and attention cost grows quadratically with
          length. &ldquo;Quadratically&rdquo; is literal: in self-attention
          (Module 3) every token attends to every other token, so a context
          of n tokens needs roughly n&sup2; attention score computations.
          Double the context from 1,000 to 2,000 tokens and the attention
          work roughly quadruples (1M to 4M pairs); go from 1,000 to 10,000
          and it grows a hundredfold (1M to 100M pairs). That is why context
          windows are a hard engineering limit, not just a setting: a
          1M-token window sounds like free memory, but the attention bill
          for the full window is enormous unless the architecture avoids
          full attention over the whole window (as Qwen4&apos;s hybrid
          layers do in Module 8). Practical tricks: <strong>KV caching</strong>
          (reuse the keys and values computed for earlier tokens, below),
          and summarising or retrieving instead of stuffing the whole
          history in.
        </p>
        <h3>KV cache, in depth</h3>
        <p>
          When the model processes a token, each attention layer computes a
          key (K) and a value (V) for it. On the next generation step those
          K and V values for all earlier tokens are unchanged, so they are
          cached instead of recomputed — each new token only needs its own
          K and V, then attends over the cached ones. The cache is per
          layer and per attention head, so it is not small: it grows with
          the number of tokens, the number of layers, and the size of the
          key/value vectors. This is why generation has two very different
          regimes. The first token (<strong>prefill</strong>) processes the
          whole prompt at once and is <strong>compute-bound</strong>: lots
          of arithmetic, done in parallel. Every later token
          (<strong>decode</strong>) is <strong>memory-bandwidth-bound</strong>:
          the arithmetic is tiny, but the model must stream its weights and
          the growing KV cache through memory for each single token.
        </p>
        <p>
          &ldquo;Compute-bound&rdquo; versus &ldquo;memory-bandwidth-bound&rdquo;
          is a statement about which resource is the bottleneck. A step is
          compute-bound when the processor could go faster if only it could
          do more arithmetic per second — the data is already in hand and the
          multiply-add units are the limit. A step is memory-bandwidth-bound
          when the processor is mostly idle waiting for data to arrive from
          memory — the arithmetic is trivial, but the bytes have to travel
          from GPU memory to the compute units, and the memory bus can only
          move so many gigabytes per second. Prefill is compute-bound because
          processing, say, 1,000 prompt tokens at once is a big matrix
          multiplication: the weights are loaded once and reused across all
          1,000 tokens, so arithmetic dominates. Decode is bandwidth-bound
          because generating one token needs the entire weight matrix — every
          parameter, in every layer — loaded from memory to produce a single
          token&apos;s worth of output, and then it all has to be loaded
          again for the next token. The ratio of arithmetic to bytes moved
          (the <em>arithmetic intensity</em>) collapses. That is also why
          long contexts get expensive in a second way — the cache itself
          grows with context length, and serving many long conversations at
          once can run out of GPU memory before it runs out of compute. It
          is also why batching helps decode so much: if several users&apos;
          tokens are generated together, the weights are loaded once and
          reused across the whole batch, so the per-token memory cost is
          shared.
        </p>
        <TemperatureDemo />
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Inference:</strong> running a trained, frozen model to generate text — no learning happens.</li>
            <li><strong>Logit:</strong> one token&apos;s raw, unnormalised score; only differences between logits matter.</li>
            <li><strong>Softmax:</strong> the function turning logits into probabilities that sum to 1.</li>
            <li><strong>Temperature (T):</strong> divides logits before softmax; T &lt; 1 sharpens, T &gt; 1 flattens, T = 0 is greedy.</li>
            <li><strong>Greedy decoding:</strong> always taking the top-probability token; deterministic, but prone to repetition.</li>
            <li><strong>Top-p (nucleus) sampling:</strong> keep the smallest set of top tokens whose cumulative probability reaches p, sample within it.</li>
            <li><strong>Hallucination:</strong> fluent, confident, wrong output — the model predicting plausibly, not knowingly.</li>
            <li><strong>Context window:</strong> the model&apos;s working memory; attention cost grows as n&sup2; in its length.</li>
            <li><strong>KV cache:</strong> stored keys and values for earlier tokens, so each new token is not recomputed from scratch.</li>
            <li><strong>Prefill:</strong> processing the whole prompt at once to produce the first token; compute-bound.</li>
            <li><strong>Decode:</strong> generating each subsequent token one at a time; memory-bandwidth-bound.</li>
            <li><strong>Compute-bound / memory-bandwidth-bound:</strong> bottlenecked by arithmetic speed, versus bottlenecked by how fast data can be moved from memory.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
          <button type="button" className="secondary" onClick={() => goTo('training')}>← 4. Training stages</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('agents')}>Next: 6. LLMs as agents →</button>
          </nav>
        </>
      )}
      {view === 'agents' && (
        <>
<section className="module" id="agents">
        <p className="kicker">Module 6</p>
        <h2>LLMs as agents</h2>
        <p>
          An agent is a loop around an LLM: the model reasons, takes an
          action (calls a tool, searches, runs code), observes the result, and
          reasons again. The model itself is unchanged — the system around it
          is what makes it agentic. That distinction matters, because it
          tells you where the power and where the failure modes live. The
          model contributes language understanding and planning in prose;
          everything that touches the world — files, network, money,
          databases — is done by ordinary code that the model can only
          <em>ask</em> for. An agent is therefore not a new kind of model;
          it is a program that calls a model repeatedly and lets the
          model&apos;s text decide what the program does next.
        </p>
        <h3>The agent loop: reason, act, observe</h3>
        <p>
          The loop has three steps, repeated until the task is done or a
          limit is hit. <strong>Reason:</strong> the model reads the task
          plus everything that has happened so far (the conversation history,
          including the results of earlier tool calls) and produces either a
          final answer or a decision about what to do next — usually written
          out as text first, which is why agents are often told to
          &ldquo;think step by step&rdquo; before acting. The reasoning is
          not a separate module; it is just more next-token prediction,
          conditioned on a prompt that asks for a plan. <strong>Act:</strong>
          if the model decided on a tool, the harness — your code, not the
          model — executes it: runs the search, reads the file, calls the
          API. <strong>Observe:</strong> the tool&apos;s result is fed back
          to the model as a new message, and the loop starts again with this
          new information in context. Each pass through the loop is one LLM
          call, so a ten-step task costs ten calls, and the model&apos;s
          context grows by one tool result per step. The loop needs a
          termination rule — a maximum number of steps, or the model
          emitting a final answer — because nothing in the loop itself
          guarantees it will stop: a confused model can call the same failing
          tool forever, and only the harness can cut it off (Module 7 shows
          the code for this).
        </p>
        <p>
          Why does the loop help at all, if the model is unchanged? Because
          it turns a one-shot guess into an iterative process with feedback
          from reality. A bare model answering &ldquo;what is the weather in
          Atlanta?&rdquo; must guess from training data, which is stale by
          construction. An agent can call a weather tool, read the actual
          temperature, and then answer from that observation. The loop also
          lets the model correct itself: a failed tool call returns an error
          message, the model reads it, and it can try a different argument
          instead of confidently continuing with a wrong result. The cost is
          compounding error: every step is a fresh chance for the model to
          misread an observation, pick the wrong tool, or drift off-task,
          and a mistake early in the chain poisons every step after it.
          That is why agent reliability is mostly about the harness — good
          tools, clear error messages, tight step limits — rather than
          about the model being smarter.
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
        <p>
          The mechanism is worth spelling out, because RAG is just Module
          2&apos;s cosine similarity put to work. Offline, you split your
          documents into chunks, embed each chunk into a vector, and store
          the vectors in a database (a <em>vector store</em>). At query
          time, you embed the user&apos;s question with the same embedding
          model, measure cosine similarity between the question vector and
          every chunk vector, and take the top few chunks — the ones whose
          vectors point most nearly the same way as the question&apos;s.
          Those chunks are pasted into the prompt, usually with an
          instruction such as &ldquo;answer using only the passages
          below,&rdquo; and the model generates its answer conditioned on
          them. Nothing about the model&apos;s weights changes: RAG is a
          prompt-construction trick, not training. That is its strength —
          you can add new documents at any time without retraining — and its
          limit: the model only sees the chunks you retrieved. If retrieval
          misses the right chunk, or retrieves a plausible-looking wrong one,
          the model will answer confidently from the wrong material, and no
          amount of temperature tuning fixes that. Retrieval quality, chunk
          size, and the embedding model are therefore the real levers, not
          the generation settings.
        </p>
        <h3>Tools / function calling</h3>
        <p>
          Give the model a list of tools with schemas, and train it to emit a
          structured call (e.g. JSON) instead of plain text when a tool fits.
          The system executes the call and feeds the result back as a new
          message. The model never actually runs code — it asks the harness
          to, which is why tool permissions and sandboxing matter.
        </p>
        <p>
          A <strong>JSON schema</strong> is a precise, machine-readable
          description of a tool: its name, a natural-language description of
          what it does, and the arguments it takes — each argument&apos;s
          name, its type (string, number, boolean, and so on), and whether
          it is required. The schema is doing two jobs at once. For the
          model, it is a specification it can read: the description tells it
          <em>when</em> the tool is appropriate, and the argument list tells
          it <em>what information</em> it must supply. For your code, it is
          a contract you can validate against: if the model&apos;s JSON does
          not match the schema — a missing required argument, a string where
          a number was expected — you can reject it and ask the model to try
          again, instead of executing a malformed call. The model emits the
          call as text that happens to be JSON; your harness parses it,
          checks it against the schema, runs the real function, and returns
          the result as a message. That parse-and-validate step is a security
          boundary as much as a correctness one: the model can be tricked by
          text in a document or a web page into requesting a dangerous tool
          call (a prompt-injection attack), so the harness must treat the
          model&apos;s requested call the way a server treats untrusted
          input — check the arguments, check the permissions, and never hand
          it a tool whose side effects you would not accept from an
          arbitrary stranger. Module 7 walks through a schema field by
          field and shows the loop that runs it.
        </p>
        <h3>Memory</h3>
        <p>
          A model has no memory between sessions except what you put in the
          prompt. Short-term memory is the context window; long-term memory
          is files, notes, or a vector store that get retrieved into the
          prompt — exactly the RAG pattern, applied to the user&apos;s own
          history.
        </p>
        <p>
          The two kinds of memory differ in every property that matters.
          The <strong>context window</strong> is short-term memory: it is
          exact, it is in the model&apos;s attention right now, and it is
          expensive — every token in it costs compute on every step (Module
          5), and it is wiped the moment the session ends. Anything the
          model needs to reason carefully about should be here, in full. A
          <strong>vector store</strong> (or a plain file of notes) is
          long-term memory: it is cheap to store almost unlimited amounts,
          it persists across sessions, but it is lossy — retrieval returns
          only the few chunks that scored highest on embedding similarity,
          which may or may not be the ones the model actually needs, and
          the model never sees the rest. The design question for any agent
          is therefore what goes where: the current task, the latest tool
          results, and the user&apos;s immediate request belong in the
          context window; background knowledge, past conversations, and
          accumulated notes belong in the store, retrieved on demand. A
          common failure is confusing the two — stuffing an entire history
          into the context window until it is slow and the model attends
          worst to the middle of it, or, conversely, relying on retrieval
          for something the model needs verbatim, like the exact error
          message from the last tool call.
        </p>
        <h3>Evals</h3>
        <p>
          If you cannot measure it, you cannot improve it. An eval is a set
          of tasks with a scoring rule (exact match, a rubric, or a stronger
          model as judge), run on every change. Agent work lives or dies on
          evals: a prompt tweak that feels better on one example can quietly
          break ten others, and only a suite catches that.
        </p>
        <p>
          The scoring rule is the whole game, and the three common kinds sit
          on a spectrum from strict to subjective. <strong>Exact match</strong>
          is the strictest: the model&apos;s output must equal the expected
          answer character for character (after some normalisation, like
          trimming whitespace). It is unambiguous and automatable, but it
          only fits tasks with one right answer — a number, a date, a
          function name — and it will mark a correct answer wrong if it is
          phrased differently. <strong>Rubric scoring</strong> is a checklist
          written by a human: for example, &ldquo;mentions the refund policy
          (1 point), gives the correct deadline (1 point), does not invent a
          phone number (1 point).&rdquo; A grader — a person, or a script
          checking for keywords — awards points per item. Rubrics handle
          open-ended answers, but writing a good rubric is itself skilled
          work: a rubric that is too loose passes bad answers, and one that
          is too specific fails good ones. <strong>LLM-as-judge</strong>
          hands the grading to a stronger model, prompted with the task, the
          expected answer, and a scoring instruction, and asked to rate the
          output. It scales to open-ended tasks that no exact match could
          cover, but it inherits the judge model&apos;s biases — judges
          tend to prefer long, confident answers and answers in their own
          style — so a judge should itself be calibrated against human
          grades on a sample before you trust it. Whichever rule you use,
          the discipline is the same: a fixed task set, run the same way
          every time, so that a change in the score means a change in the
          agent, not a change in the test.
        </p>
        <p>
          One metric worth defining precisely, because it comes up constantly
          in agent work, is <strong>pass@1</strong>: the fraction of tasks
          the agent solves on its first attempt — one sample, one try, no
          retries, no second chances. Illustrative example: if an agent scores pass@1 = 0.6 on a
          suite of 100 tasks, it solved 60 of them on the first attempt. It
          is the honest number for a deployed agent, because users do not
          get to re-roll: they see the first answer. (The &ldquo;@1&rdquo;
          is there because you can also measure pass@k — solved within k
          attempts — which is always higher, and which flatters an agent
          that is unreliable but occasionally lucky.)
        </p>
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Agent:</strong> a loop around an unchanged LLM — reason, act, observe — with code doing everything that touches the world.</li>
            <li><strong>Agent loop (reason–act–observe):</strong> model decides, harness executes a tool, result is fed back as a new message.</li>
            <li><strong>RAG:</strong> retrieve relevant chunks by embedding similarity, paste them into the prompt, generate conditioned on them.</li>
            <li><strong>Embedding similarity:</strong> cosine similarity between vectors; the retrieval signal behind RAG (Module 2).</li>
            <li><strong>Function calling:</strong> the model emitting a structured (JSON) tool call for the harness to execute.</li>
            <li><strong>JSON schema:</strong> a machine-readable tool description — name, purpose, and typed, required arguments — that the model reads and the harness validates against.</li>
            <li><strong>Short-term memory:</strong> the context window — exact, expensive, wiped at session end.</li>
            <li><strong>Long-term memory:</strong> files, notes, or a vector store, retrieved into the prompt on demand — cheap, persistent, lossy.</li>
            <li><strong>Eval:</strong> a fixed task set with a scoring rule, re-run on every change to catch regressions.</li>
            <li><strong>Exact match:</strong> output must equal the expected answer; strict, automatable, narrow.</li>
            <li><strong>Rubric scoring:</strong> a human-written checklist of points awarded per criterion.</li>
            <li><strong>LLM-as-judge:</strong> a stronger model grading outputs; scalable, but biased and needing calibration.</li>
            <li><strong>pass@1:</strong> the fraction of tasks solved on the first attempt, with no retries.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
          <button type="button" className="secondary" onClick={() => goTo('inference')}>← 5. Inference</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('building')}>Next: 7. Building with LLMs →</button>
          </nav>
        </>
      )}
      {view === 'building' && (
        <>
<section className="module" id="building">
        <p className="kicker">Module 7</p>
        <h2>Building with LLMs</h2>
        <p>
          Everything so far was how a model works. This module is how you
          use one: the three pieces every LLM app is built from are an API
          call, a tool call, and a loop. None of the three is complicated on
          its own; the skill is in how they compose, and in the failure
          modes that only show up when they do.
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
        <h3>Why message roles exist</h3>
        <p>
          A chat API does not take a single blob of text; it takes a list of
          messages, each tagged with a <strong>role</strong>, because the
          model needs to know who said what — and, more importantly, whose
          instructions outrank whose. The <strong>system</strong> role is
          the developer&apos;s instruction to the model: its persona, its
          constraints, its output format. It is sent first, it is not
          written by the end user, and models are trained to treat it as
          the highest-priority instruction — the user&apos;s request should
          not be able to override it. (That priority is a training
          convention, not a security guarantee: a sufficiently clever user
          message can still talk a model out of its system instructions,
          which is why system prompts are not a substitute for real
          validation on the harness side.) The <strong>user</strong> role is
          the end user&apos;s request — the thing to be answered. The
          <strong>assistant</strong> role is the model&apos;s own previous
          replies, sent back to it so the conversation has continuity. The
          distinction matters because the model treats the roles
          differently: it is trained to follow system instructions, answer
          user messages, and continue in the style of its own assistant
          messages. If you put the user&apos;s text into a system message,
          or your instructions into a user message, you are fighting that
          training, and the model&apos;s behaviour gets less predictable.
          There is a fourth role you will meet below, <strong>tool</strong>,
          for feeding a tool&apos;s result back into the conversation.
        </p>
        <h3>Temperature and max_tokens in an API call</h3>
        <p>
          <code>temperature=0.7</code> in the call above is the same T from
          Module 5: it divides the logits before the softmax. At 0.7 the
          distribution is sharpened a little below the model&apos;s natural
          T = 1 — a common default for assistant-style answers, deterministic
          enough to stay on track but not so greedy that the prose goes
          flat. Raise it toward 1.0 or above for brainstorming, where you
          want variety; drop it toward 0 for extraction or classification,
          where you want the single most likely answer every time. Note that
          the API&apos;s temperature is a per-call choice, not a property of
          the model: the same model behaves differently at different
          temperatures, and two calls with the same prompt at T = 0.7 can
          still differ, because sampling is random — only T = 0 (greedy) is
          deterministic.
        </p>
        <p>
          <code>max_tokens=200</code> is a cap on the length of the
          model&apos;s reply, measured in tokens, not words or characters. Illustrative example: 200 tokens is
          roughly 150 words at the usual ~4 characters per token. It is a
          ceiling, not a target: the model may stop earlier if it emits its
          end-of-turn token, and it will stop mid-sentence if it hits the
          cap, with no warning in the text itself. Two consequences follow.
          First, max_tokens is a cost and latency control — you are charged
          per token generated, so an uncapped call on an open-ended prompt
          can run long and expensive. Second, a cap that is too low silently
          truncates the answer, so if an answer looks cut off, the first
          thing to check is whether max_tokens was the limit — the API
          response carries a finish reason (usually
          <code>length</code> versus <code>stop</code>) that tells you
          exactly that.
        </p>
        <p>
          The response is just text (plus metadata). There is no magic
          channel: if you want the model to remember anything between calls,
          you send the history back in as messages, which is why long
          conversations cost more — every call re-sends the context.
        </p>
        <p>
          That last point deserves emphasis, because it is the single
          biggest surprise in the cost model of LLM apps. The API is
          stateless: the provider keeps no memory of your conversation
          between calls. Each call is a fresh forward pass over the entire
          message list you send. Illustrative example: a ten-turn conversation therefore does not
          cost ten replies&apos; worth of tokens; it costs the sum of ten
          ever-longer prompts, because turn ten re-sends turns one through
          nine. This is why production apps summarise or trim history, and
          why the <code>response.choices[0].message.content</code> line in
          the pseudocode is doing real work: <code>response</code> is the
          whole API reply, <code>choices[0]</code> is the first (and usually
          only) completion it contains, <code>message</code> is that
          completion&apos;s message object, and <code>content</code> is the
          text itself. Your code typically appends that message to the
          message list before the next call, so the model&apos;s own words
          come back to it tagged as <code>assistant</code>.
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
        <h3>Walking through the schema, field by field</h3>
        <p>
          A <strong>JSON schema</strong> is a JSON document that describes
          the shape of another JSON document — here, the shape of a valid
          call to <code>get_weather</code>. Each field is doing a distinct
          job. <code>&ldquo;name&rdquo;: &ldquo;get_weather&rdquo;</code> is
          the tool&apos;s identifier: the string the model must emit to
          select this tool, and the key your harness uses to look up the
          real function. <code>&ldquo;description&rdquo;</code> is prose for
          the model, not for humans: it is what the model reads to decide
          <em>when</em> this tool applies — &ldquo;Get the current weather
          for a city&rdquo; tells it to reach for this tool when the user
          asks about weather, and not when they ask about stocks. A vague
          description is a real bug: if two tools have overlapping
          descriptions, the model will pick between them essentially at
          random.
        </p>
        <p>
          <code>&ldquo;parameters&rdquo;</code> describes the arguments the
          tool takes. <code>&ldquo;type&rdquo;: &ldquo;object&rdquo;</code>
          says the arguments arrive as a JSON object — a set of named
          fields — rather than a single value. <code>properties</code> lists
          those fields: here there is one, <code>city</code>, whose
          <code>&ldquo;type&rdquo;: &ldquo;string&rdquo;</code> says it must
          be text, and whose own <code>description</code> tells the model
          what counts as a valid value (&ldquo;City name, e.g.
          Atlanta&rdquo; — so it should send <code>&ldquo;Atlanta&rdquo;</code>,
          not <code>&ldquo;Georgia&rdquo;</code> or a zip code).
          <code>&ldquo;required&rdquo;: [&ldquo;city&rdquo;]</code> says the
          call is invalid without that field: your harness can reject a call
          that omits it, and the model knows it must ask the user for the
          city rather than guessing. Optional arguments, by contrast, are
          simply left out of the <code>required</code> list. The schema says
          nothing about what the tool <em>does</em> — there is no code here,
          no URL, no API key. It is purely a description, and the real
          implementation lives entirely on your side, under the same name.
          That separation is the security boundary: the model can only
          request calls you have described, and you decide what each
          described name actually executes.
        </p>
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
        <p>
          Note the shape of that reply. The model did not answer the user;
          it emitted a structured object with a <code>name</code> and an
          <code>arguments</code> object. Your code must therefore handle two
          kinds of model output — plain text (an answer) and a tool call —
          and the API marks which one it is, so you do not have to guess by
          parsing prose. The <code>arguments</code> arrive as a JSON string
          your code parses; if parsing fails, or a required field is
          missing, that is an error to feed back to the model, not a crash.
          And the <code>tool</code>-role message that carries the result back
          is deliberately not a <code>user</code> message: it tells the
          model &ldquo;this is data from the world, not something the user
          said,&rdquo; so the model can weigh it differently — in
          particular, so that text inside a tool result (a web page, a file)
          is less likely to be mistaken for an instruction from the user.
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
        <h3>How the loop&apos;s moving parts work</h3>
        <p>
          <code>MAX_STEPS = 8</code> is the guard rail that stops an agent
          running forever. It is a hard cap on loop iterations, not on tokens
          or time: the agent gets eight chances to call tools, and if it has
          not finished by then, the loop ends. Eight is a judgement call, not
          a law — too low and legitimate multi-step tasks get cut off
          mid-work; too high and a confused model burns eight (or eighty)
          expensive LLM calls going in circles. The Python
          <code>for...else</code> at the end is doing quiet work here: the
          <code>else</code> block runs only if the loop finished all eight
          steps <em>without</em> hitting <code>break</code>, so it is
          exactly the &ldquo;gave up, hit the limit&rdquo; branch.
        </p>
        <p>
          <code>tools = [read_file, run_tests, edit_file]</code> is the list
          of real Python functions you defined — the agent&apos;s hands. The
          model never sees these functions; it sees their schemas (as in the
          section above), and the harness maps the name the model emits back
          to the function. <code>messages</code> is the conversation so far,
          seeded with a system message (the agent&apos;s standing
          instructions) and the user&apos;s task. It is the agent&apos;s
          entire memory: everything the model knows about what has happened
          lives in this list, and it grows by two entries per loop iteration
          — the model&apos;s reply and the tool result.
        </p>
        <p>
          Inside the loop, step 1 (<code>reply = call_llm(messages,
          tools=tools)</code>) is the reasoning step: one LLM call, with the
          full history and the tool schemas. Step 2 is the termination check:
          <code>if reply.tool_call is None: break</code> — if the model
          answered in plain text instead of requesting a tool, it is done,
          and the loop exits. Step 3 is the action, and the
          <code>try/except</code> around <code>execute_tool</code> is the
          second guard rail: if the tool throws — a missing file, a failing
          test command, a malformed argument — the exception is caught and
          turned into a plain string, <code>&ldquo;Tool failed: ...&rdquo;</code>,
          instead of crashing the program. Step 4 appends that result as a
          <code>tool</code>-role message, so the next iteration&apos;s model
          call sees the outcome and can reason about it. That is how the
          agent recovers: it reads &ldquo;Tool failed: file not
          found&rdquo;, realises it used the wrong path, and tries a
          different one. Without the try/except, the first tool error would
          end the whole run; without feeding the error back as an observation,
          the model would never know the tool had failed at all.
        </p>
        <p>
          The two details that make or break this loop are the guard rails:
          a max-steps limit so a confused model cannot loop forever, and
          errors fed back as observations so the model can recover from a
          failed tool call instead of crashing. Everything else — planning,
          memory, RAG from Module 6 — is extra context or extra tools bolted
          onto this same loop.
        </p>
        <p>
          One more property worth noticing: the loop&apos;s cost and latency
          are per iteration, and the context grows every iteration. An
          eight-step agent task is eight LLM calls, and the eighth call
          re-sends the whole history — the task, every earlier reply, and
          every tool result, including the full output of a test run or a
          file read. That is why real agents truncate or summarise tool
          results before appending them: an untrimmed 10,000-line test log
          pasted into the context makes every subsequent call slower, more
          expensive, and worse at attending to the parts that matter.
        </p>
        <h3>Few-shot prompting</h3>
        <p>
          <strong>Few-shot prompting</strong> means showing the model one or
          two input/output examples inside the prompt, instead of (or in
          addition to) describing the task in words. The model is a
          pattern-completer: give it two examples of &ldquo;input X →
          output Y&rdquo; in the format you want, and the third input will
          be completed in the same format, because continuing the pattern is
          the most probable continuation. A single example is one-shot; zero
          examples, just instructions, is zero-shot. Examples are usually
          stronger than description for anything with a precise format —
          a JSON shape, a naming convention, an edge-case rule — because a
          description has to be interpreted, while an example can be copied.
          The pitfalls are choosing unrepresentative examples (the model will
          copy their quirks, including their mistakes) and using too many
          (each example costs context, and beyond a handful the returns
          flatten while the prompt keeps growing).
        </p>
        <h3>Prompt engineering pitfalls</h3>
        <ul>
          <li><strong>Vague instructions:</strong> &ldquo;make it better&rdquo; has no testable meaning. Say what good looks like: format, length, audience, and what to do when unsure.</li>
          <li><strong>No examples:</strong> one or two input/output examples (few-shot) usually beat a paragraph of description, especially for formats and edge cases. The model copies patterns more reliably than it follows abstract rules, so show the shape of the answer you want rather than only describing it.</li>
          <li><strong>Stuffing too much context:</strong> a 100k-token prompt costs more, runs slower, and the model attends worse to the middle of it. Retrieve the relevant pieces instead (Module 6, RAG). The failure is specific and measurable — recall of facts buried mid-context drops — so &ldquo;more context&rdquo; is not the same as &ldquo;more informed.&rdquo;</li>
          <li><strong>No evals:</strong> a prompt that works on your one test can quietly break on the next ten. Write a small suite of cases with expected outcomes before you start tuning. Without a fixed suite, every tweak is judged by feel, and feel does not catch regressions.</li>
          <li><strong>Trusting the first answer:</strong> for anything that matters, ask for reasoning, verify against a tool or a source, and never let the model&apos;s confidence substitute for a check. Confidence in the text is fluency, not evidence — the model sounds equally sure when it is right and when it is hallucinating (Module 5).</li>
        </ul>
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>API call:</strong> sending a list of role-tagged messages to a hosted model and receiving a reply; stateless, so history must be re-sent each time.</li>
            <li><strong>System role:</strong> the developer&apos;s standing instructions; highest priority, sent first, not written by the user.</li>
            <li><strong>User role:</strong> the end user&apos;s request.</li>
            <li><strong>Assistant role:</strong> the model&apos;s previous replies, sent back for continuity.</li>
            <li><strong>Tool role:</strong> a tool&apos;s result, fed back as a message so the model can reason about it.</li>
            <li><strong>temperature (API):</strong> the Module 5 sampling knob, set per call; 0.7 is a common assistant default.</li>
            <li><strong>max_tokens:</strong> the cap on reply length in tokens; hitting it truncates the answer mid-sentence.</li>
            <li><strong>JSON schema:</strong> a description of a tool — name, description, typed parameters, required fields — that the model reads and the harness validates.</li>
            <li><strong>Function calling:</strong> the model emitting a structured tool call (name + arguments) for the harness to execute.</li>
            <li><strong>Agent loop:</strong> reason → act → observe, repeated until the model answers directly or a step limit is hit.</li>
            <li><strong>MAX_STEPS:</strong> the hard cap on loop iterations that stops a confused agent looping forever.</li>
            <li><strong>Error feedback:</strong> turning a failed tool call into a tool-role observation so the model can recover instead of crashing.</li>
            <li><strong>Few-shot prompting:</strong> showing one or two input/output examples so the model copies the pattern.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
          <button type="button" className="secondary" onClick={() => goTo('agents')}>← 6. LLMs as agents</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('shrinking')}>Next: 8. Making a big model small →</button>
          </nav>
        </>
      )}
      {view === 'shrinking' && (
        <>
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
          Read the formula as a product of two independent choices. The first
          factor, <code>parameters</code>, is the architecture: how many weights
          the model has — 7 billion for a 7B model — fixed when the model was
          designed and trained. The second factor, <code>bytes per
          parameter</code>, is the storage format: how many bytes each weight
          occupies in memory. The total memory is the two multiplied together,
          so there are exactly two ways to shrink it: fewer parameters, or
          fewer bytes per parameter. Quantization attacks the second factor;
          distillation attacks the first; LoRA attacks neither — it attacks
          the cost of <em>changing</em> the weights, as the sections below
          show. Note what the formula leaves out: it is the memory for the
          weights alone. At run time you also need memory for the KV cache
          (Module 5), which grows with context length, and for activations
          during the forward pass — so the formula is a floor, not the whole
          bill.
        </p>
        <p>
          For a 7B model: FP32 (4 bytes) is 28 GB, FP16/BF16 (2 bytes) is 14 GB,
          INT8 (1 byte) is 7 GB, INT4 (0.5 bytes) is 3.5 GB. So INT4 is 8× smaller
          than FP32 before any quality loss is considered — and quality loss is real
          and varies by model, method, and calibration data, so this module gives
          no percentage for it.
        </p>
        <p>
          The arithmetic is just the formula applied four times: 7 billion
          &times; 4 bytes = 28 billion bytes &asymp; 28 GB; &times; 2 bytes =
          14 GB; &times; 1 byte = 7 GB; &times; 0.5 bytes = 3.5 GB. The
          names are the formats. <strong>FP32</strong> is 32-bit floating
          point — 4 bytes per weight, the precision models are usually
          trained in. <strong>FP16</strong> and <strong>BF16</strong> are
          16-bit floating point — 2 bytes per weight; FP16 has more precision
          and less range, BF16 has more range and less precision, and BF16
          is the usual choice for training because its range matches FP32.
          <strong>INT8</strong> is 8-bit integer — 1 byte per weight, so only
          256 distinct values per weight instead of the billions a float can
          represent. <strong>INT4</strong> is 4-bit integer — half a byte per
          weight, so 16 distinct values, and two weights share each byte.
          Each step down halves the memory, but each step also throws away
          information: a weight that was 0.3729 becomes the nearest value the
          coarser format can represent, and that rounding error is the price
          of the saving. The 8&times; figure — 28 GB down to 3.5 GB — is a
          ratio of storage, not a claim about quality: an INT4 model is 8&times;
          smaller and also measurably less accurate, by an amount that depends
          on the model, the quantization method, and the calibration data used
          to choose the scales.
        </p>

        <h3>Quantization: fewer bits per weight</h3>
        <p>
          Same architecture, same parameter count — each weight is stored in fewer
          bits. A weight x is mapped to an integer with a scale s and a zero-point z:
        </p>
        <pre className="formula"><code>x_q = round(x / s) + z,   x̂ = s · (x_q − z)</code></pre>
        <p>
          There are two formulas because quantization is a round trip, and the
          two directions do different jobs. The first, <code>x_q = round(x / s)
          + z</code>, is the <em>encoding</em>: it turns a real-valued weight
          <code>x</code> into a small integer <code>x_q</code> that can be
          stored in a few bits. The second, <code>x̂ = s · (x_q − z)</code>,
          is the <em>decoding</em>: it turns the stored integer back into an
          approximate weight <code>x̂</code> (read &ldquo;x-hat&rdquo; — the
          hat marks it as a reconstruction, not the original) for use in
          arithmetic. The model never computes with the integers directly;
          it dequantizes back to approximate floats on the fly.
        </p>
        <p>
          The two new symbols are the whole method. The <strong>scale
          s</strong> is the step size between neighbouring representable
          values: it is a positive real number, and it sets the resolution.
          Dividing by s maps the weight&apos;s range onto the integer range;
          multiplying by s on the way back restores the scale. A smaller s
          means finer steps and smaller rounding errors, but s is not free:
          it is set by the range of weights it has to cover, because the
          integers only span a fixed range (INT8 spans −128…127). If the
          weights span −1.0 to +1.0, s has to be roughly 1/128 &asymp; 0.008
          to fit; a weight range ten times wider forces s ten times larger,
          and every weight then gets ten times coarser. The <strong>zero-point
          z</strong> is an integer offset that says which stored integer
          corresponds to the real value zero. In the symmetric case, where
          weights are centred on zero, z = 0 and zero maps to zero. In the
          asymmetric case — weights that are mostly positive, say, spanning
          0.0 to 1.0 — you would waste half the integer range on negative
          values that never occur, so z shifts the mapping: the smallest
          weight maps to the smallest integer, zero maps to some z in the
          middle, and the whole integer range is used. In short: s sets the
          spacing, z sets the alignment, and together they are the entire
          description of how a block of weights was compressed.
        </p>
        <p>
          Illustrative example, with real numbers: take s = 0.05 and z = 0,
          and three weights, x = 0.32, −0.18 and 0.07. Encoding: 0.32 / 0.05
          = 6.4, rounded to 6; −0.18 / 0.05 = −3.6, rounded to −4; 0.07 /
          0.05 = 1.4, rounded to 1. So the stored integers are 6, −4 and 1.
          Decoding: 6 &times; 0.05 = 0.30; −4 &times; 0.05 = −0.20; 1
          &times; 0.05 = 0.05. The reconstructions are 0.30, −0.20 and 0.05,
          against originals of 0.32, −0.18 and 0.07 — each off by 0.02. That
          is not a coincidence: rounding to the nearest integer can move a
          value by at most half a step, so the error in x̂ is at most s/2 =
          0.025, and it is there for every weight, on every forward pass.
          The model tolerates it because neural networks are robust to small
          perturbations in individual weights — but the error is systematic,
          it accumulates across billions of weights, and it is worst exactly
          where the weights matter most, which is the outlier problem below.
        </p>
        <p>
          INT8 spans −128…127. FP16 → INT8 halves memory; FP16 → INT4 quarters it.
          Two flavours: PTQ (post-training quantization — no retraining, fast, small
          quality drop) vs QAT (quantization-aware training — retrain with fake
          quantization in the loop, better quality, more work). The weights that hurt
          most are the outliers, a few very large weights; per-channel or grouped
          scales (GPTQ, AWQ) exist to handle them. Use quantization when you want
          the <em>same</em> model to run cheaper and faster, e.g. on a laptop or phone.
        </p>
        <p>
          The two flavours differ in when the model gets a chance to adapt to
          the rounding. <strong>PTQ</strong> (post-training quantization)
          takes a finished, trained model and quantizes it as-is: choose the
          scales from a small set of calibration data (a few hundred
          sentences run through the model to see the range of weights and
          activations), round the weights, and ship it. It is fast — hours,
          not weeks — and needs no training data or GPUs beyond calibration,
          which is why it is the default for deploying an existing model.
          <strong>QAT</strong> (quantization-aware training) puts fake
          quantization into the training loop itself: during training, each
          weight is rounded to its quantized value and then dequantized
          before being used, so the forward pass sees the rounding error and
          the gradient updates learn weights that are robust to it. The
          result is a model that loses less quality at the same bit-width,
          at the cost of a real training run — data, compute, and time.
          Roughly: PTQ is &ldquo;compress what you have,&rdquo; QAT is
          &ldquo;train a model that compresses well.&rdquo;
        </p>
        <p>
          The <strong>outlier</strong> problem is why a single global scale
          fails. In a real model, most weights in a layer cluster near zero,
          but a few are much larger — sometimes ten or a hundred times the
          typical magnitude. A single scale s has to be large enough to cover
          the largest outlier, and that large s then makes the steps coarse
          for the thousands of ordinary weights, whose differences get
          rounded away. The fix is to stop sharing one scale across the whole
          layer: <strong>per-channel scales</strong> give each output channel
          (each row of the weight matrix) its own s and z, so a channel with
          large weights gets a large scale and a channel with small weights
          gets a fine one; <strong>grouped scales</strong> go finer still,
          giving a separate scale to each small block of, say, 128 weights
          along a row. <strong>GPTQ</strong> and <strong>AWQ</strong> are
          PTQ methods built on this idea, and they differ in how they handle
          the damage. GPTQ quantizes weights column by column and, after
          each weight is rounded, adjusts the not-yet-quantized weights to
          compensate for the error it just introduced — an error-feedback
          scheme that keeps the layer&apos;s output close to the original.
          AWQ instead observes that a small number of weights matter
          disproportionately (the ones whose input activations are large)
          and protects those salient weights — scaling them up before
          quantization so their rounding error shrinks relative to their
          size. Both are ways of spending the limited precision where it
          hurts least, and both are post-training: no retraining required.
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
          Read the loss as a weighted sum of two lessons the student is being
          taught at once. <code>L</code> is the total loss — the single number
          training minimises. <code>α</code> (alpha) is a weight between 0 and
          1 that balances the two terms: the first term gets weight α, the
          second gets weight (1 − α), so α = 1 means &ldquo;learn only from
          the true labels&rdquo; and α = 0 means &ldquo;learn only from the
          teacher.&rdquo; <code>CE(y, student)</code> is the
          <strong>cross-entropy</strong> between the true label <code>y</code>
          (the correct answer, a one-hot distribution: probability 1 on the
          right token, 0 everywhere else) and the student&apos;s predicted
          distribution — the same next-token loss from Module 1, equal to
          −log P(student assigns to the true token). It rewards the student
          for putting probability on the right answer, and it is the only
          term that cares about the ground truth at all.
        </p>
        <p>
          The second term is the distillation itself. <code>KL</code> is the
          <strong>Kullback–Leibler divergence</strong>, a measure of how
          different two probability distributions are: KL(P, Q) is zero when
          P and Q are identical, and grows as they diverge — in particular,
          it grows large when P puts real probability somewhere that Q puts
          almost none. Here P is the teacher&apos;s distribution and Q is
          the student&apos;s, so minimising the KL term means making the
          student&apos;s distribution match the teacher&apos;s, everywhere,
          not just at the top. Both distributions are softened by the same
          temperature T: <code>softmax(teacher/T)</code> divides the
          teacher&apos;s logits by T before the softmax, and likewise for the
          student. <code>T</code> here is the distillation temperature (the
          same mathematical trick as Module 5&apos;s sampling temperature,
          used for a different purpose): at T = 1 the distributions are as
          trained, sharp and concentrated; at higher T they flatten, and the
          runner-up probabilities — normally so small they would be invisible
          in the loss — become large enough to matter. The <code>T²</code>
          factor is a correction for that flattening: dividing logits by T
          shrinks the gradients of the KL term by roughly a factor of
          1/T², so multiplying by T² restores the term to a comparable scale
          to the cross-entropy term, keeping the α balance meaningful across
          different choices of T. Without it, raising T would silently
          down-weight the distillation term to nothing.
        </p>
        <p>
          <strong>Dark knowledge</strong> is what the second term transfers
          that the first term cannot. The true label says only
          &ldquo;Paris is right&rdquo;; the teacher&apos;s distribution says
          &ldquo;Paris is right, Lyon is a plausible near-miss, Marseille
          is further off, and &lsquo;the&rsquo; is not a city at all.&rdquo;
          That ranking of wrong answers carries information about how the
          teacher generalises — which confusions are sensible and which are
          nonsense — and a student trained on it learns the teacher&apos;s
          judgement, not just its answers. Illustrative example: suppose the
          teacher&apos;s logits for three tokens are 3, 1 and 0. At T = 1,
          softmax gives roughly 0.844, 0.114 and 0.042 — the runner-up is
          barely visible. At T = 4, the scaled logits are 0.75, 0.25 and 0,
          and softmax gives roughly 0.481, 0.292 and 0.227: now the student
          can clearly see that the second token is far more plausible than
          the third, and the KL term rewards it for reproducing that whole
          shape. The student is being rewarded, in plain language, for
          matching the teacher&apos;s entire opinion — including its doubts —
          while also getting the right answer, with α deciding how much each
          lesson counts.
        </p>
        <p>
          The student has fewer layers and a smaller hidden size, so it is faster
          at inference, not just smaller on disk. Use distillation when you need a
          small model that behaves like the big one — and you have the teacher plus
          the data and compute to train the student.
        </p>
        <p>
          That last sentence is the key difference from quantization.
          Quantization keeps the same architecture and parameter count and
          only changes the bytes per weight; distillation produces a
          genuinely different, smaller model — fewer layers, narrower hidden
          size, fewer parameters — so each forward pass does less arithmetic
          and runs faster, not just fits in less memory. The price is that
          distillation is a training run: you need the teacher model to
          generate the soft targets, the training data to run it on, and the
          compute to train the student. It is worth it when the student will
          be run millions of times and the per-call saving compounds, or
          when the teacher is too big to deploy at all.
        </p>

        <h3>LoRA: freeze the model, train a tiny patch</h3>
        <p>
          Keep the base weights W₀ frozen and learn only a low-rank update
          ΔW = B·A, scaled by α/r. Note the correct form:
        </p>
        <pre className="formula"><code>W′ = W₀ + (α/r) · B·A</code></pre>
        <p>
          Each symbol is a matrix or a number with a distinct role.
          <code>W₀</code> (W-nought) is the original, pretrained weight matrix
          of one layer — frozen, never updated, and the thing that holds
          almost all of the model&apos;s knowledge. <code>W′</code> (W-prime)
          is the adapted weight matrix actually used at inference: the base
          plus the patch. <code>B</code> and <code>A</code> are the two
          small matrices whose product is the patch: <code>B</code> is
          d&times;r and <code>A</code> is r&times;k, where d and k are the
          dimensions of <code>W₀</code> (d rows, k columns) and <code>r</code>
          is the <strong>rank</strong>. Rank is the bottleneck width: the
          update ΔW = B·A can only express changes that pass through an
          r-dimensional bottleneck, so r controls how expressive the patch
          can be — r = 8 means the update is built from 8 underlying
          directions, however large d and k are. The constraint is
          r ≪ min(d, k): r much smaller than either dimension of the weight
          matrix, which is what makes the patch small. <code>α</code> (alpha)
          is a scaling hyperparameter you choose, and <code>α/r</code> is the
          factor the patch is multiplied by before being added to W₀. It
          exists so that changing r does not silently change the size of the
          update: if you double r, the product B·A roughly doubles in scale
          (more terms contributing), so dividing by r keeps the effective
          update size stable, and α then sets the overall strength. α is often
          set as a multiple of r, so that α/r is a small number like 1 or
          2; the exact value is a tuning decision, not a law.
        </p>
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
        <p>
          Why the count is 2·d·r: full fine-tuning trains every entry of
          W₀, which has d &times; k entries — 4096 &times; 4096 =
          16,777,216. LoRA trains only B and A. B has d &times; r entries
          (4096 &times; 8 = 32,768) and A has r &times; k entries
          (8 &times; 4096 = 32,768), so the total is 32,768 + 32,768 =
          65,536. When d = k, the two are equal and the total is 2·d·r; in
          general it is d·r + r·k = r·(d + k). The ratio is 65,536 /
          16,777,216 = 0.00390625, about 0.39% — roughly one trainable
          parameter in 256. Two practical consequences follow. First, the
          optimizer state and gradients are that much smaller too, so LoRA
          fine-tuning fits on a single consumer GPU where full fine-tuning
          would need a cluster. Second, because the patch can be merged —
          W′ computed once, stored as an ordinary weight matrix — the
          deployed model is exactly the same size and speed as the base
          model, with no extra layers and no extra latency; you can also
          keep several patches (one per task) and swap them onto the same
          frozen base. What LoRA cannot do is make the deployed model
          smaller: W₀ is still there, in full, at inference time.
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
          <strong>MoE routing</strong> is what makes &ldquo;35B parameters,
          3.8B active&rdquo; possible. MoE stands for mixture of experts:
          instead of one big feed-forward network in each layer, the model
          has many smaller networks — the <em>experts</em> — and a small
          routing network (the <em>router</em>) that looks at each token
          and picks which experts should process it. Here there are 256
          routed experts per MoE layer, and the router picks 8 of them for
          each token, plus one <em>shared expert</em> that processes every
          token regardless. So each token is processed by 9 experts out of
          257 — roughly 3.5% of the expert capacity — and the other 247
          experts&apos; weights are never loaded for that token. That is why
          the three numbers differ. <em>Total parameters</em> (~35B for the
          main network) is everything stored: all 256 experts in every
          layer. <em>Active parameters</em> (~3.8B per token) is what is
          actually used for one token: the shared expert, the 8 routed
          experts, and the non-expert parts (attention, embeddings) — about
          11% of the main network. And <em>disk size</em> (~56B parameters
          in total) adds the further ~20.5B parameters in the per-layer
          n-gram embedding table — a lookup table that stores embeddings for
          common multi-token sequences (n-grams), layer by layer, so the
          model can recognise familiar phrases directly. That table is
          enormous on disk, but each token reads only 16 rows of it — a
          tiny slice — so its cost per token is small even though its
          storage cost is large. The lesson generalises: for a MoE model,
          &ldquo;how big is it&rdquo; has three answers, and the one that
          determines speed and cost per token is the active count, not the
          total.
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
          The layer pattern is a division of labour. A <strong>Gated
          DeltaNet</strong> layer is a recurrent-style layer: instead of
          attending to every earlier token (Module 3), it keeps a
          fixed-size memory — a matrix of constant size that does not grow
          with context length — and updates it as each token arrives, with a
          gate deciding what to keep and what to overwrite. The name suggests the mechanism: &ldquo;gated&rdquo; points to a
          keep/forget decision, and &ldquo;delta&rdquo; to an update driven by the
          difference between what the layer predicted and what it observed —
          but the source material only states that the layer updates a
          fixed-size memory, so treat that reading of the name as an
          interpretation, not a verified mechanism. Because the memory is
          fixed-size, processing each new token costs a constant amount of
          work, not work that grows with the whole context — which is what
          makes a 1M-token context affordable. The price is that a
          fixed-size memory is a summary: it cannot reproduce an exact
          distant token on demand. That is what the fourth layer is for: a
          <strong>sparse-attention</strong> layer that can look back at
          individual distant tokens — attending to a selected subset of the
          past rather than all of it — so the model can still retrieve a
          specific fact from a million tokens ago when it needs to. Three
          cheap summary layers, then one precise retrieval layer, repeated
          ten times over 40 layers: that hybrid is the whole trick behind
          the 1M-token window without the n&sup2; attention bill from Module
          5.
        </p>
        <p>
          <strong>Speculative decoding</strong> is a way of generating faster
          without changing what the model outputs. A small, fast draft model
          — here, a <strong>multi-token prediction head</strong>, an extra
          output head trained to predict several tokens ahead at once —
          proposes a short run of candidate tokens. The big model then
          checks them all in a single parallel pass, accepts the longest
          prefix that matches what it would have generated itself, and keeps
          going from there. When the draft is usually right, most tokens are
          produced by the cheap draft and only verified by the expensive
          model, so generation speeds up; when the draft is wrong, the big
          model&apos;s verification discards the bad tokens and the output is
          exactly what the big model alone would have produced. The reported
          +22% speed on Apple Silicon M5 with the Q4 quant is a
          vendor-reported figure for that hardware and that quantization, not
          a universal speedup — the gain depends on how often the draft is
          right and on the hardware.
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
          The download numbers are worth reading as three different
          quantities, the same way the parameter numbers are. <strong>Q4_K_M</strong>
          is the quantization format in the file&apos;s name: Q4 means
          roughly 4-bit quantization (the &ldquo;K&rdquo; and &ldquo;M&rdquo;
          denote a particular GGUF quantization scheme and size tier — a
          medium-sized variant in that family). <strong>GGUF</strong> is the
          file format used by llama.cpp-style inference engines for storing
          a quantized model on disk. The <strong>36 GB file</strong> is the
          download and disk footprint: what you store. The <strong>21.9 GB
          of resident RAM</strong> is the working memory the model actually
          occupies while running — a different number from the file size,
          because the file and the running process are not the same thing.
          The practical point is the one in the text: 21.9 GB fits inside a
          32 GB Apple Silicon Mac, with room to spare for the operating
          system and the KV cache — so a model whose full-precision weights
          would need far more memory runs on one machine, because of the
          quantization arithmetic at the top of this module. And the
          adaptation path is LoRA, as in the section above: freeze the base
          weights, train only the small B·A patch, merge it back if you want
          — the same idea, applied to a model that is itself already
          quantized and MoE-routed.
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
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>memory = parameters × bytes per parameter:</strong> weight memory is the product of architecture size and storage format.</li>
            <li><strong>Quantization:</strong> storing the same weights in fewer bits; same parameter count, smaller and slightly less accurate.</li>
            <li><strong>Scale (s):</strong> the step size between representable values; sets quantization resolution.</li>
            <li><strong>Zero-point (z):</strong> the stored integer that corresponds to real zero; aligns the mapping.</li>
            <li><strong>PTQ:</strong> post-training quantization — compress a finished model, no retraining.</li>
            <li><strong>QAT:</strong> quantization-aware training — retrain with fake quantization in the loop, better quality, more work.</li>
            <li><strong>Outlier weights:</strong> a few very large weights that force a coarse scale for a whole layer.</li>
            <li><strong>Per-channel / grouped scales:</strong> separate scales per channel or per block, so outliers do not punish ordinary weights.</li>
            <li><strong>GPTQ / AWQ:</strong> PTQ methods that handle outliers — GPTQ by compensating for rounding error, AWQ by protecting salient weights.</li>
            <li><strong>Distillation:</strong> training a genuinely smaller student to imitate a teacher&apos;s whole distribution.</li>
            <li><strong>Dark knowledge:</strong> the information in the teacher&apos;s ranking of wrong answers.</li>
            <li><strong>KL divergence:</strong> a measure of how different two probability distributions are; zero when identical.</li>
            <li><strong>Cross-entropy (CE):</strong> −log P(true token); rewards the student for the right answer.</li>
            <li><strong>LoRA:</strong> freeze W₀, train only the low-rank patch B·A, scaled by α/r; shrinks training cost, not deployed size.</li>
            <li><strong>Rank (r):</strong> the bottleneck width of the LoRA patch; r ≪ min(d, k).</li>
            <li><strong>MoE / routed experts:</strong> many small networks per layer, with a router picking a few per token (here 8 of 256, plus one shared expert).</li>
            <li><strong>Active vs total vs disk parameters:</strong> what one token uses (~3.8B), what is stored in the main network (~35B), what is on disk including the n-gram table (~56B).</li>
            <li><strong>Gated DeltaNet:</strong> a layer that updates a fixed-size memory per token — constant cost per token, summary rather than exact recall.</li>
            <li><strong>Sparse attention:</strong> attending to a selected subset of distant tokens, for exact retrieval in long contexts.</li>
            <li><strong>Speculative decoding / multi-token prediction:</strong> a fast draft proposes several tokens; the big model verifies them in parallel.</li>
            <li><strong>Q4_K_M GGUF:</strong> a ~4-bit quantized model file (36 GB) needing 21.9 GB of resident RAM.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
          <button type="button" className="secondary" onClick={() => goTo('building')}>← 7. Building with LLMs</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('reasoning')}>Next: 9. Reasoning & test-time compute →</button>
          </nav>
        </>
      )}
{view === 'reasoning' && (
        <>
<section className="module" id="reasoning">
        <p className="kicker">Module 9</p>
        <h2>Reasoning &amp; test-time compute</h2>
        <p>
          Everything so far has treated a model as something you train once
          and then run. This module is about the second axis: once a model
          is trained, you can still make it better at answering a hard
          question by spending more compute <em>at inference time</em> —
          letting it generate intermediate tokens before it answers,
          sampling several attempts and voting, or checking its own work.
          None of this changes the weights. It changes how much work the
          frozen model does on your one question, and the bill for that
          work is paid in tokens, latency, and money.
        </p>
        <h3>Chain-of-thought: thinking out loud, token by token</h3>
        <p>
          <strong>Chain-of-thought</strong> is the simplest version of the
          idea: instead of asking the model for the answer directly, you
          ask it to work through the problem step by step first, and the
          answer comes last. Mechanically, nothing special is happening —
          it is still next-token prediction (Module 1), one token at a
          time, with the weights frozen (Module 5). What changes is
          <em>which</em> tokens the model generates before it commits to
          an answer. The intermediate steps become part of the context, and
          every later token is conditioned on them, exactly as every token
          is conditioned on everything before it. The &ldquo;thinking&rdquo;
          is not a separate hidden process; it is ordinary generated text,
          sitting in the context window, steering what comes next.
        </p>
        <p>
          Why does generating more tokens help? Because it decomposes one
          hard prediction into many easy ones. Answering &ldquo;what is
          47 &times; 36?&rdquo; in a single token is a hard prediction:
          the model must jump straight from the question to a four-digit
          number, and there is no intermediate state to hold the partial
          work. Writing out &ldquo;47 &times; 30 = 1,410; 47 &times; 6 =
          282; 1,410 + 282 = 1,692&rdquo; turns the same problem into a
          sequence of small predictions, each of which is easy — a
          two-digit multiplication, an addition — and each of which leaves
          its result in the context for the next step to use. The model is
          not doing more arithmetic per token; it is spending more tokens
          so that no single token has to do very much. Compute per token
          is cheap (one forward pass, Module 5), and the context window
          acts as a scratchpad: write a partial result down, and you do
          not have to hold it in the weights.
        </p>
        <p>
          That is also why chain-of-thought has two characteristic failure
          modes. First, <strong>an early wrong step poisons the rest</strong>:
          every later token is conditioned on the earlier ones, so if step
          two is wrong, steps three, four and five will faithfully build on
          the wrong number, and the final answer inherits the error. The
          model has no way to step back and notice, because it cannot
          un-generate a token. Second, <strong>verbosity without
          verification</strong>: longer is not automatically better. A
          model can produce pages of plausible-looking steps that never
          actually check anything — restating the question, hedging,
          circling — and each extra token is another chance to drift.
          Chain-of-thought helps when the steps are genuinely easier than
          the leap; it hurts when the steps are just more opportunities to
          be wrong. That is why the rest of this module is about checking
          the chain, not just lengthening it.
        </p>
        <h3>Reasoning effort: a knob on how long the model thinks</h3>
        <p>
          Recent providers expose this trade-off directly as a
          <strong>reasoning effort</strong> setting — typically a ladder
          of levels such as low, medium, high (and, on some providers,
          xhigh). What the setting changes is how many intermediate
          tokens the model is allowed, or encouraged, to generate before
          it produces its visible answer. Those intermediate tokens are
          often called <strong>thinking tokens</strong>: tokens the model
          generates for its own reasoning, which may or may not be shown
          to you, but which you are billed for either way. A low-effort
          call answers almost directly; a high-effort call spends many
          more tokens working through the problem first.
        </p>
        <p>
          The cost follows directly from Module 5. Decode is
          memory-bandwidth-bound and each token costs one forward pass
          over the full weights, so more thinking tokens means more
          forward passes, more latency, and a larger bill — roughly in
          proportion to the number of tokens. If one answer costs T
          thinking tokens plus A answer tokens, the inference work is
          proportional to T + A, and raising the effort level raises T.
          That is the trade-off in one line: you are buying accuracy with
          tokens. On easy questions the extra tokens buy almost nothing —
          the model already knew the answer, and the thinking is filler.
          On hard questions, where the direct answer would be a guess, the
          extra tokens are where the accuracy comes from. The practical
          rule is therefore to match the effort to the question: low for
          lookups and rewrites, high for multi-step maths, hard debugging,
          or anything where a wrong first guess is expensive.
        </p>
        <p>
          One subtlety: thinking tokens consume the context window just
          like visible tokens. A very long chain of thought on a long
          prompt can push the total context toward the window limit, and
          attention cost grows as n&sup2; (Module 5), so the price of
          thinking is not only the tokens themselves but the longer
          context every later token has to attend over. The KV cache
          (Module 5) means the earlier thinking tokens are not recomputed,
          but they still occupy cache memory and still get attended to.
        </p>
        <h3>Self-consistency: sample several chains, take the majority</h3>
        <p>
          If one chain of thought can go wrong at an early step, a natural
          fix is to run several independent chains and take the answer
          that appears most often — <strong>self-consistency</strong>.
          Sample N reasoning chains for the same question (which needs
          temperature above 0 — at T = 0 greedy decoding would produce the
          same chain N times, Module 5), extract the final answer from
          each, and return the majority answer. The intuition is voting:
          if each chain is more likely right than wrong, and their errors
          are unrelated, then the majority is more likely right than any
          single chain.
        </p>
        <p>
          That intuition can be written down exactly, under one strong
          assumption. Suppose each chain independently reaches the right
          answer with probability p, and there are N chains. The majority
          is right whenever more than half the chains are right:
        </p>
        <pre className="formula"><code>P(majority right) = Σ<sub>k&gt;N/2</sub> C(N, k) · p<sup>k</sup> · (1 − p)<sup>N−k</sup></code></pre>
        <p>
          Read it piece by piece. <code>N</code> is the number of sampled
          chains. <code>p</code> is the probability that any one chain
          reaches the right answer. <code>k</code> is a count of correct
          chains, and the sum runs over every <code>k</code> greater than
          N/2 — every outcome in which the majority is right.
          <code>C(N, k)</code> is the binomial coefficient, the number of
          ways to choose which k of the N chains are the correct ones.
          <code>p<sup>k</sup></code> is the probability that those k
          chains are right, and <code>(1 − p)<sup>N−k</sup></code> is the
          probability that the other N − k chains are wrong. Each term is
          the probability of one particular majority outcome; adding them
          gives the total probability that the vote lands on the right
          answer. The formula only helps when p &gt; 0.5: if a single
          chain is more likely wrong than right, the majority is more
          likely wrong too, and voting makes things worse.
        </p>
        <p>
          Illustrative example — suppose each chain is right with
          probability p = 0.6, independently, and you sample N = 5 chains.
          The majority is right when k = 3, 4, or 5 chains are right:
        </p>
        <ul>
          <li>k = 3: C(5, 3) &times; 0.6&sup3; &times; 0.4&sup2; = 10 &times; 0.216 &times; 0.16 &asymp; 0.346.</li>
          <li>k = 4: C(5, 4) &times; 0.6&#8308; &times; 0.4&sup1; = 5 &times; 0.1296 &times; 0.4 &asymp; 0.259.</li>
          <li>k = 5: C(5, 5) &times; 0.6&#8309; = 1 &times; 0.0778 &asymp; 0.078.</li>
          <li>Total: 0.346 + 0.259 + 0.078 &asymp; 0.68. Voting lifted accuracy from 0.60 for one chain to about 0.68 for the majority of five.</li>
        </ul>
        <p>
          The catch is the word <em>independently</em>, which is doing a
          lot of work. Real chains are not independent: they come from the
          same model, the same weights, the same misunderstanding of the
          question. If the model misreads the problem, all five chains
          tend to misread it the same way, and the vote confidently
          returns the shared wrong answer. Self-consistency helps most
          against <em>random</em> slips — an arithmetic slip in one chain,
          a wrong turn that other chains avoid — and least against
          systematic misunderstanding. And it costs N times the tokens:
          five chains means roughly five times the inference bill of one.
          That is the same trade-off as reasoning effort, paid in parallel
          rather than in sequence.
        </p>
        <h3>Verification: checking is easier than generating</h3>
        <p>
          There is an asymmetry that the whole field leans on:
          <strong>verification is often easier than generation</strong>.
          Producing a correct proof, a correct program, or a correct
          calculation from scratch is hard; checking a candidate is
          usually much cheaper. You can verify 47 &times; 36 = 1,692 by
          dividing 1,692 by 36, or by recomputing it a different way, in
          far less work than it took to produce the answer the first time.
          The same asymmetry is why unit tests are so powerful for code:
          writing a function that passes the tests is the hard part, but
          running the tests on a candidate function takes milliseconds and
          gives a definite yes or no.
        </p>
        <p>
          Verification comes in three flavours. <strong>Self-verification</strong>
          is asking the same model to check its own answer — re-read the
          steps, recompute, look for contradictions. It is cheap, since it
          is just more tokens, but it inherits the model&apos;s own blind
          spots: a model that made an error often cannot see it on a second
          look, for the same reason it made it the first time.
          <strong>External verifiers</strong> are separate checkers: a
          second, often smaller model trained or prompted only to judge
          correctness, or a reward model that scores candidate answers.
          They are independent of the generator, so they can catch errors
          the generator is blind to — but they can be wrong too, and now
          you have two models to trust instead of one.
          <strong>Tool-based checking</strong> is the strongest form, and
          it is where Module 6&apos;s agent loop comes back in: run the
          code and see if the tests pass, evaluate the arithmetic with a
          calculator, look the fact up with retrieval. The tool does not
          guess; it executes. A candidate answer that passes a real test
          suite is verified by reality, not by another round of
          next-token prediction.
        </p>
        <p>
          The practical pattern is therefore generate-and-verify: sample
          several candidate answers (or chains), verify each one, and keep
          the one that passes. This is strictly stronger than majority
          voting, because a single verified answer beats five agreeing
          unverified ones — but it only works where verification exists.
          Code has tests, maths has recomputation, factual claims have
          sources. Open-ended writing has no verifier, which is why
          test-time compute helps least exactly where answers are most
          subjective.
        </p>
        <h3>Test-time scaling: a second scaling axis</h3>
        <p>
          Put the pieces together and you get <strong>test-time
          scaling</strong>: the idea that inference-time compute is a
          second scaling axis, alongside training compute. Training
          scaling (Module 4) says a bigger model, trained on more tokens,
          is better. Test-time scaling says that for a fixed trained
          model, spending more compute per question — longer chains,
          higher reasoning effort, more sampled chains, verification
          passes — also makes answers better. The two axes trade off
          against each other: for a fixed budget, you can train a bigger
          model and think briefly, or train a smaller model and think
          longer.
        </p>
        <p>
          When is thinking longer the right call, and when is building
          bigger? Thinking longer wins when the task is hard in a way
          that decomposes — multi-step reasoning, where each step is easy
          and checkable — and when the question is rare or one-off, so
          the extra inference cost is paid once. Building bigger wins when
          the task needs knowledge rather than steps: no amount of
          thinking lets a small model recall a fact it never learned, and
          a bigger model answers easy questions in a single forward pass
          instead of burning hundreds of thinking tokens on each one.
          Roughly: thinking longer substitutes for reasoning ability,
          which a bigger model has baked in; it does not substitute for
          knowledge, which only training (or retrieval, Module 6) can
          supply. And the two axes are not independent — the biggest
          models are also the ones whose chains of thought are most
          reliable, because each step is more likely right.
        </p>
        <p>
          Both axes also share the same shape: <strong>diminishing
          returns</strong>. The first doubling of thinking tokens — from
          a direct answer to a short chain — buys the most, because it
          turns an impossible leap into manageable steps. The next
          doubling buys less, and the one after that less still: the
          model is now polishing steps it already gets right, or
          generating filler, while the token bill keeps growing linearly.
          The same is true of sampling more chains: going from 1 chain to
          5 lifts the majority accuracy noticeably (0.60 to about 0.68 in
          the illustrative example above), but going from 5 to 50 buys
          far less, because the remaining errors are the correlated ones
          that voting cannot fix. Test-time compute is therefore a knob
          with a sweet spot, not a ladder to climb forever — and the
          sweet spot depends on the question, which is why the reasoning
          effort setting exists at all.
        </p>
        <p>
          One last accounting note, because it decides whether any of this
          is worth doing: the cost of thinking is paid per question, while
          the cost of training is paid once. A model that thinks ten times
          longer on every question costs ten times as much to serve,
          forever, on every query. That is why providers charge for
          thinking tokens, and why the cheapest correct answer is usually
          the shortest chain that is still verified — not the longest
          chain you can afford.
        </p>
        <ReasoningEffortExplorer />
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Chain-of-thought:</strong> generating intermediate reasoning steps as tokens before the answer, so each step is conditioned on the last and no single prediction has to do all the work.</li>
            <li><strong>Thinking tokens:</strong> intermediate tokens generated for reasoning before the visible answer; billed and counted against the context window whether or not they are shown.</li>
            <li><strong>Reasoning effort:</strong> a provider setting (low / medium / high / xhigh) controlling how many thinking tokens the model spends per answer; higher effort costs more tokens, latency, and money.</li>
            <li><strong>Self-consistency:</strong> sampling N reasoning chains for one question and returning the majority answer.</li>
            <li><strong>Majority vote:</strong> the most frequent final answer across sampled chains; helps when each chain is more likely right than wrong and errors are uncorrelated.</li>
            <li><strong>Self-verification:</strong> asking the same model to check its own answer by re-reading or recomputing it; cheap, but shares the model&apos;s blind spots.</li>
            <li><strong>External verifier:</strong> a separate model or scoring rule that judges a candidate answer&apos;s correctness.</li>
            <li><strong>Tool-based checking:</strong> verifying an answer by execution — running code against tests, recomputing with a calculator, checking against a retrieved source.</li>
            <li><strong>Test-time scaling:</strong> improving answers by spending more compute at inference time, a second scaling axis alongside training compute.</li>
            <li><strong>Diminishing returns:</strong> each further doubling of thinking tokens or sampled chains buys a smaller accuracy gain than the last, while cost keeps growing linearly.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
          <button type="button" className="secondary" onClick={() => goTo('shrinking')}>← 8. Making a big model small</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('multimodal')}>Next: 10. Multimodality →</button>
          </nav>
        </>
      )}
      {view === 'multimodal' && (
        <>
<section className="module" id="multimodal">
        <p className="kicker">Module 10</p>
        <h2>How models see: multimodality</h2>
        <p>
          A transformer only ever sees one thing: a sequence of vectors, one
          per token (Module 3). It has no eyes and no ears, and it cannot
          be given a picture directly — a picture is a grid of pixels, not
          a sequence of vectors. Multimodality is the trick of converting
          every other kind of input into that same shape, so that the same
          transformer machinery can work on it. An image becomes a sequence
          of patch tokens, audio becomes a sequence of frame tokens, video
          becomes a sequence of frame tokens over time, and once everything
          is tokens, the model can attend across modalities exactly as it
          attends across words in a sentence.
        </p>
        <p>
          That is the whole idea, and everything in this module is a
          consequence of it. The interesting questions are all about the
          conversion: what information survives being turned into tokens,
          what gets thrown away, how the model learns which image tokens go
          with which words, and what breaks when the conversion is lossy.
          A model that reads a chart is not &ldquo;seeing&rdquo; the way you
          do — it is reading a token sequence that a vision encoder
          produced from pixels, and the quality of that token sequence
          decides almost everything about what the model can and cannot do
          with the image.
        </p>
        <h3>Images as tokens: patches</h3>
        <p>
          The standard way to turn an image into tokens is to cut it into
          a grid of small squares called <strong>patches</strong>. Take a
          224&nbsp;×&nbsp;224-pixel image — the input size the original
          Vision Transformer (ViT) was designed around — and cut it into
          16&nbsp;×&nbsp;16-pixel patches. Each patch is 16&nbsp;×&nbsp;16
          pixels, so the image yields 224/16 = 14 patches across and 14
          down, for 14&nbsp;×&nbsp;14 = 196 patches total. The number of
          image tokens is just the number of patches:
        </p>
        <pre className="formula"><code>N_patches = (H / P) × (W / P)</code></pre>
        <p>
          Read it symbol by symbol. <strong>H</strong> and{' '}
          <strong>W</strong> are the image height and width in pixels.
          <strong>P</strong> is the patch size in pixels — the side length
          of one square. <strong>H / P</strong> is how many patches fit
          across the height, <strong>W / P</strong> how many fit across
          the width, and multiplying them gives the total patch count,
          which is the token count for the image. Patch size is a
          trade-off dial: smaller patches mean more tokens and finer
          detail, but the token count grows quadratically — halving P from
          16 to 8 quadruples the tokens from 196 to 784 — and every one of
          those tokens costs attention compute (Module 3) and context
          window (Module 5).
        </p>
        <p>
          Illustrative example: a 224&nbsp;×&nbsp;224 image with 16-pixel
          patches gives (224/16)&nbsp;×&nbsp;(224/16) = 14&nbsp;×&nbsp;14 =
          196 tokens. The same image with 32-pixel patches gives
          7&nbsp;×&nbsp;7 = 49 tokens — four times fewer, but each patch
          now covers four times the area, so fine detail inside a patch
          is averaged away. A 1024&nbsp;×&nbsp;1024 photo with 16-pixel
          patches would give 64&nbsp;×&nbsp;64 = 4,096 tokens, which is
          why real systems do not feed full-resolution photos in at full
          patch density: they downscale the image, use larger patches, or
          both, and accept the detail loss.
        </p>
        <p>
          Each patch then has to become a vector — an embedding, in
          Module 2&apos;s language. But there is a difference from text.
          A text token&apos;s embedding is a <em>lookup</em>: the token ID
          indexes a row in a learned table. A patch has no ID and no table
          row; its embedding has to be <em>computed</em> from its pixels.
          The patch&apos;s 16&nbsp;×&nbsp;16&nbsp;×&nbsp;3 numbers (height
          × width × three colour channels) are flattened into one long
          list and multiplied by a learned matrix — a linear projection,
          the same operation Module 3 uses to make queries, keys and
          values — producing a vector of the model&apos;s embedding
          dimension. A positional embedding is added, because unlike text
          tokens a patch has no natural order: patch number 37 means
          nothing unless the model also knows it sits in row 3, column 9.
          The result is a sequence of 196 vectors, and from here on the
          transformer treats them exactly like 196 text tokens.
        </p>
        <p>
          Those 196 vectors are usually not used raw. They are first passed
          through a <strong>vision encoder</strong> — itself a transformer
          (the ViT) that runs self-attention over the patches, so each
          patch&apos;s vector absorbs context from the rest of the image
          before the language model ever sees it. A patch that is just blue
          pixels becomes, after the encoder, a vector that also knows it
          is part of a sky, or part of a car door, depending on its
          neighbours. The encoder&apos;s output — one vector per patch, or
          sometimes a single pooled vector summarising the whole image — is
          what gets handed to the language model.
        </p>
        <PatchTokenViewer />
        <h3>Audio as tokens: frames over time</h3>
        <p>
          Audio is one-dimensional in time, so the conversion is different
          but the shape of the result is the same. Raw audio is a waveform:
          tens of thousands of amplitude samples per second. Feeding raw
          samples as tokens would make even a short clip thousands of
          tokens long, so the standard first step is a{' '}
          <strong>spectrogram</strong>: slice the waveform into short
          overlapping windows (tens of milliseconds each) and, for each
          window, measure how much energy there is at each frequency. The
          result is a two-dimensional picture — time along one axis,
          frequency along the other, brightness meaning loudness — and it
          is usually compressed onto the mel scale, which spaces
          frequencies the way human hearing does, giving a{' '}
          <strong>log-mel spectrogram</strong>.
        </p>
        <p>
          The spectrogram is then chunked into frames along the time axis,
          and an <strong>audio encoder</strong> — again, typically a
          transformer — turns each frame into a vector, exactly as the
          vision encoder turns each patch into a vector. A few seconds of
          speech become a few dozen or a few hundred audio tokens,
          depending on the frame rate. Speech models such as Whisper slice
          audio into fixed windows (30 seconds in Whisper&apos;s case) and
          encode each window independently, which is why very long audio
          is processed in chunks rather than all at once.
        </p>
        <p>
          The important point is what survives. A text transcript of speech
          keeps the words and throws away everything else: pitch, pace,
          pauses, emphasis, whether the speaker sounds angry or tired. An
          audio token sequence keeps those things, because the spectrogram
          encodes them and the encoder&apos;s vectors can carry them. That
          is why a multimodal model can in principle tell that a speaker
          is being sarcastic from tone of voice, while a model given only a
          transcript cannot — the information was discarded before the
          model ever saw it. The same logic runs in reverse for generation:
          a model that outputs audio tokens can control prosody; a model
          that outputs text cannot.
        </p>
        <h3>Video: frames over time, and the token budget explodes</h3>
        <p>
          Video is images over time, so the naive conversion is to tokenise
          every frame as an image and concatenate the results. The token
          count is then frames times patches per frame:
        </p>
        <pre className="formula"><code>tokens_video = frames × patches_per_frame</code></pre>
        <p>
          <strong>frames</strong> is the number of sampled frames (not
          necessarily every frame of the video), and{' '}
          <strong>patches_per_frame</strong> is the patch count from the
          formula above. The multiplication is the problem: video token
          counts grow in two dimensions at once, and they grow fast.
        </p>
        <p>
          Illustrative example: take a 10-second clip, sampled at 1 frame
          per second, with each frame tokenised as a 224&nbsp;×&nbsp;224
          image at 16-pixel patches (196 tokens per frame). That is
          10&nbsp;×&nbsp;196 = 1,960 tokens — already a substantial chunk
          of context. At the video&apos;s native 30 frames per second it
          would be 300&nbsp;×&nbsp;196 = 58,800 tokens for ten seconds of
          video, before a single word of text. Nobody does that. Real
          systems sample sparsely (a frame or two per second), shrink each
          frame&apos;s token count (larger patches, or pooling the
          encoder&apos;s patch vectors down to a handful per frame), or
          compress across time so that tokens represent short clips rather
          than single frames. Every one of those choices trades away
          temporal detail: sample at 1 frame per second and anything that
          happens between frames — a quick gesture, a ball crossing the
          goal line — is invisible to the model, because it was never
          turned into a token.
        </p>
        <h3>What an encoder does, in Module 2&apos;s language</h3>
        <p>
          An encoder is a learned function from raw input to vectors. A
          text embedding is a table lookup: token ID in, vector out. An
          image or audio encoder is a small neural network: pixels or
          spectrogram frames in, vector out. The output is the same kind
          of object in both cases — a point in a high-dimensional space
          where direction carries meaning (Module 2) — which is what makes
          the whole trick work: once an image patch and a word are both
          vectors in the same space, the transformer can compare them,
          attend between them, and mix them.
        </p>
        <p>
          But &ldquo;the same space&rdquo; has to be arranged, not
          assumed. A vision encoder trained on its own produces vectors in
          its own space; a text model&apos;s embeddings live in a
          different one, and there is no reason a picture of a dog and the
          word <code>dog</code> would land anywhere near each other. The
          standard way to align them is <strong>contrastive
          training</strong>, the idea behind CLIP: train on pairs of images
          and their captions, and adjust the encoders so that the cosine
          similarity (Module 2) between a matching image vector and text
          vector is high, and between mismatched pairs is low. After
          enough pairs, &ldquo;picture of a dog&rdquo; and the word{' '}
          <code>dog</code> point in similar directions, and cosine
          similarity between an image vector and a text vector becomes a
          meaningful measure of whether they describe the same thing. That
          shared space is what lets a model retrieve an image from a text
          query, or caption an image at all: the two modalities have been
          taught a common geometry.
        </p>
        <p>
          There is a cheaper alternative to full alignment, and it is what
          most bolted-on systems actually do (see below): a{' '}
          <strong>projector</strong>, a small learned layer — often just
          one linear projection — that maps the vision encoder&apos;s
          output vectors into the language model&apos;s embedding space.
          The projector is trained while the rest of the model is frozen,
          so the cost is small. The price is that the mapping is shallow:
          a linear layer can rotate and stretch the vision vectors into
          the text space, but it cannot teach the language model anything
          new about images. Whatever the vision encoder failed to extract
          from the pixels is gone, and the projector cannot recover it.
        </p>
        <h3>Natively multimodal vs bolted-on</h3>
        <p>
          There are two architectures, and the difference is when the
          modalities meet. In a <strong>natively multimodal</strong> model,
          text, image, audio and video tokens are all fed into one
          transformer, trained jointly from the start (or from an early
          stage) on mixed data. The model learns shared representations:
          the same layers process a word and a patch, and the model can
          develop features that are genuinely cross-modal — a notion of
          &ldquo;dog&rdquo; that is neither purely textual nor purely
          visual. Because the whole model is trained together, information
          can flow both ways: text can sharpen visual understanding, and
          vision can sharpen text.
        </p>
        <p>
          In a <strong>bolted-on</strong> model, a separate vision encoder
          is wired into a pre-trained, often frozen, text model — usually
          through a projector, as above. The language model never saw an
          image during its own training; it just receives image vectors
          that have been translated into its embedding space and treats
          them as if they were unusual text tokens. A third variant is a
          pipeline of separate models: one model captions the image, and a
          text model reasons about the caption. That is the loosest
          coupling of all — the text model never sees the image, only
          somebody else&apos;s description of it.
        </p>
        <p>
          The trade-offs follow from the construction. Native models are
          the most capable in principle: nothing is lost in translation
          between separate components, and the model can learn
          cross-modal reasoning that no pipeline can express. But they are
          the most expensive to build — joint training needs large amounts
          of paired and interleaved multimodal data, which is scarcer and
          harder to curate than plain text, and a full training run from
          scratch. Bolted-on models are cheap: take a strong open text
          model, a strong vision encoder, train a projector, and you have
          a working vision-language model in days rather than months, reusing
          billions of dollars of prior training. The cost is a ceiling: the
          frozen language model cannot adapt its internal representations
          to vision, the projector is a narrow bridge, and visual
          understanding stays shallow in exactly the ways the failure
          section below describes. Pipelines are cheapest of all and
          degrade fastest: every stage throws away information, and the
          captioning model&apos;s mistakes become the reasoning
          model&apos;s facts, with no way for it to check.
        </p>
        <p>
          A practical rule of thumb: if the task needs the model to
          reason <em>about</em> the image — to notice a detail, compare
          two regions, follow a diagram — the coupling matters, and
          bolted-on systems hit their ceiling sooner. If the task only
          needs the model to <em>condition on</em> the image — to describe
          it, or answer a question whose answer is obvious in it — a
          bolted-on model is often good enough, and far cheaper.
        </p>
        <h3>Cross-modal attention and grounding</h3>
        <p>
          Once image patches and text tokens share one sequence, attention
          (Module 3) does the cross-modal work with no new mechanism. A
          text token produces a query, as usual; the image patches produce
          keys and values, as usual; and the attention weights say how
          much that word attends to each patch. When the model generates
          the word <code>dog</code> while describing a photo, the query
          from <code>dog</code> can match the keys of the patches
          containing the dog, and the weighted average of those
          patches&apos; values flows into the representation of{' '}
          <code>dog</code>. That is cross-modal attention: the same
          QKᵀ / √dₖ formula from Module 3, with the sequence now mixing
          modalities, so a row of the attention matrix can span from a
          word to a region of the image.
        </p>
        <p>
          <strong>Grounding</strong> is the name for making that link
          explicit: connecting a word or phrase to a specific region of the
          image — a bounding box, or a set of patches. A grounded model can
          answer &ldquo;where is the dog?&rdquo; not with a sentence but
          with a location, or can take &ldquo;the red car on the
          left&rdquo; and point at it. Grounding is usually trained
          explicitly, on data where phrases are annotated with boxes; it
          does not fall out of captioning for free, because a model can
          produce a correct caption while attending to the wrong patches,
          and nothing in the captioning loss would punish it.
        </p>
        <p>
          Two cautions. First, attention weights are not a reliable
          explanation of what the model used: a high weight on a patch
          does not prove the model&apos;s answer came from that patch, and
          a low weight does not prove it ignored it — attention is one
          step in a deep stack, and later layers can transform or discard
          what attention gathered (Module 3&apos;s warning about
          interpreting attention applies here too). Second, grounding is
          only as precise as the patch grid: a model that grounds to
          16-pixel patches cannot point more precisely than one patch, so
          fine localisation needs small patches, which costs tokens — the
          same trade-off from the patch section, returning in a new form.
        </p>
        <h3>What text-only models fundamentally cannot do</h3>
        <p>
          A text-only model&apos;s world is strings. Anything that cannot
          be put into words without loss is out of reach, and several
          important things cannot. Fine visual detail: the exact shade of
          a colour, the texture of a surface, whether two lines in a
          diagram actually meet — all of this is either absent from a text
          description or present only approximately, and the model cannot
          recover what was never written down. Reading charts and diagrams:
          a chart&apos;s meaning lives in the spatial arrangement of marks,
          and a textual description of a chart is already an
          interpretation, not the chart itself. Spatial reasoning from
          pixels: left of, behind, overlapping, contained in — these are
          geometric relations that a model can only guess at from words,
          while a multimodal model can read them off the patch layout.
          And speech with prosody: as the audio section showed, a
          transcript discards tone, pace and emphasis, so a text-only
          model cannot hear sarcasm, urgency, or a question asked as a
          statement.
        </p>
        <p>
          None of this is a matter of scale. A bigger text-only model is
          still a function from strings to strings; it cannot conjure
          pixels it was never given. That is the real argument for
          multimodality: it is not a feature, it is an expansion of what
          the model can observe at all.
        </p>
        <h3>Where multimodal models still fail</h3>
        <p>
          Expanding what the model can observe does not mean it observes
          well. The failures cluster around the conversion step, and they
          are predictable once you see them that way.
        </p>
        <p>
          <strong>Counting.</strong> Ask how many apples are in a photo
          and the model will often be wrong, even when the apples are
          plainly visible. Counting needs precise individuation — this
          apple versus that apple — and a patch grid that smears several
          small objects into one patch, or splits one object across
          several patches, destroys exactly that information. The model
          has no separate counting mechanism; it guesses from a
          representation that was never designed to preserve counts.
        </p>
        <p>
          <strong>Small text.</strong> Text rendered small in an image —
          a label, a footnote, a street sign in the background — is often
          misread or missed entirely. The reason is downscaling: the image
          is shrunk to the encoder&apos;s input size before patching, so
          small letters become a few blurred pixels, and no amount of
          downstream reasoning can sharpen pixels that are gone. The same
          failure hits fine detail generally: a small crack, a distant
          face, a thin wire.
        </p>
        <p>
          <strong>Hallucinated image details.</strong> Multimodal models
          hallucinate about images the same way text models hallucinate
          about facts (Module 5): when the visual evidence is thin, the
          language model fills in the most plausible continuation. It will
          describe an object that is not there, or read a sign that says
          something else, with the same fluent confidence it shows when it
          is right. The vision encoder may have delivered a faithful
          representation and the language model may still override it with
          a prior — &ldquo;stop signs are red, so this one must be
          red&rdquo; — because the language model&apos;s text priors are
          stronger than the visual evidence in its input.
        </p>
        <p>
          <strong>Spatial reasoning.</strong> Left/right confusions,
          misjudged relative sizes, failing to tell whether one object is
          in front of another: these persist even in strong models,
          because the patch grid is a coarse map and the model has no
          built-in geometry. It learns spatial relations from data, the
          way it learns everything, and the data underdetermines them.
          And <strong>reading charts</strong> remains unreliable for the
          same reason counting is: a bar chart&apos;s values live in the
          precise heights of bars, and a coarse patch representation
          blurs exactly those heights.
        </p>
        <p>
          The pattern across all four failures is the same: the model is
          only as good as its tokens. Where the conversion from pixels to
          tokens discards the information a task needs, no amount of
          transformer depth recovers it.
        </p>
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Multimodality:</strong> a model that takes more than one kind of input — text plus images, audio, video — and reasons across them.</li>
            <li><strong>Patch:</strong> a small square cut from an image (e.g. 16×16 pixels); each patch becomes one image token.</li>
            <li><strong>Vision encoder:</strong> a network (usually a transformer) that turns image patches into vectors, with each patch&apos;s vector informed by the rest of the image.</li>
            <li><strong>Audio encoder:</strong> a network that turns spectrogram frames into vectors, one per time frame.</li>
            <li><strong>Spectrogram:</strong> a two-dimensional picture of audio: time along one axis, frequency along the other, brightness meaning loudness.</li>
            <li><strong>Log-mel spectrogram:</strong> a spectrogram with frequencies spaced on the mel scale (as human hearing spaces them) and loudness on a log scale.</li>
            <li><strong>Encoder:</strong> a learned function from raw input (pixels, audio) to vectors — computed, unlike a text embedding, which is looked up.</li>
            <li><strong>Contrastive training:</strong> training that pushes matching image/text vector pairs to high cosine similarity and mismatched pairs to low similarity, aligning the two modalities into one shared space.</li>
            <li><strong>Projector:</strong> a small learned layer mapping a vision encoder&apos;s output vectors into the language model&apos;s embedding space.</li>
            <li><strong>Natively multimodal:</strong> one model trained jointly on text, image, audio and video tokens, with shared representations.</li>
            <li><strong>Bolted-on:</strong> a separate encoder wired into a pre-trained (often frozen) text model, usually through a projector.</li>
            <li><strong>Cross-modal attention:</strong> attention (Module 3) where a token of one modality — e.g. a word — attends to tokens of another, e.g. image patches.</li>
            <li><strong>Grounding:</strong> connecting a word or phrase to a specific region of an image, e.g. a bounding box or a set of patches.</li>
            <li><strong>Token budget:</strong> the context-window cost of an input; for video, frames × patches per frame.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
          <button type="button" className="secondary" onClick={() => goTo('reasoning')}>← 9. Reasoning &amp; test-time compute</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('kv-cache')}>Next: 11. KV cache deep dive →</button>
          </nav>
        </>
      )}
      {view === 'kv-cache' && (
        <>
<section className="module" id="kv-cache">
        <p className="kicker">Module 11</p>
        <h2>The KV cache, in depth</h2>
        <p>
          Module 5 introduced the KV cache in a few paragraphs: each
          attention layer computes a key (K) and a value (V) for every
          token, those K and V values do not change on later generation
          steps, so they are stored instead of recomputed — and that is
          why the first token is compute-bound (prefill) while every
          later token is memory-bandwidth-bound (decode). That was the
          headline. This module is the machinery underneath it: exactly
          what is stored and how big it is, why decoding is limited by
          memory bandwidth rather than arithmetic, why a repeated prompt
          is cheap the second time, what happens when the cache runs out
          of room, and why a million-token context window is a memory
          problem even though the weights never change.
        </p>
        <h3>What the cache stores — and why K and V, not Q</h3>
        <p>
          Recall the attention formula from Module 3:
        </p>
        <pre className="formula"><code>Attention(Q, K, V) = softmax(QKᵀ / √dₖ) V</code></pre>
        <p>
          To produce one new token, the model runs a forward pass. In
          every attention layer, the new token&apos;s query is compared
          against the key of every earlier token, the resulting weights
          pick out a mix of every earlier token&apos;s value, and that
          mix becomes part of the new token&apos;s representation. The
          crucial asymmetry is in how often each of the three vectors is
          used. A token&apos;s <strong>query</strong> is used exactly
          once: when that token is the new one being generated, its query
          asks &ldquo;what should I pay attention to?&rdquo; and is then
          never needed again — a later token will bring its own query.
          A token&apos;s <strong>key</strong> and <strong>value</strong>,
          by contrast, are used by <em>every</em> token that comes after
          it: each future token compares its query against this
          token&apos;s key, and takes a weighted share of this
          token&apos;s value. So the cache stores K and V for every
          token, in every layer, in every attention head — and Q is
          recomputed fresh for each new token, because caching it would
          save nothing.
        </p>
        <p>
          There is one more thing worth noticing about what is stored.
          The K and V for a token are not the token&apos;s embedding;
          they are projections of the token&apos;s hidden state
          <em>at that layer</em>, after all the layers below have already
          mixed in information from earlier tokens. That is why the cache
          is per layer: layer 12&apos;s keys are different objects from
          layer 3&apos;s keys, computed from different representations,
          and a new token needs all of them. The cache is, in effect, the
          model&apos;s memory of the conversation so far, stored in the
          only form attention can consume — keys to match against and
          values to mix in.
        </p>
        <h3>How big is it? The per-token formula</h3>
        <p>
          The size of the cache follows directly from what it stores.
          For each token, each layer stores one K vector and one V vector
          per attention head, and each number in those vectors takes some
          number of bytes:
        </p>
        <pre className="formula"><code>bytes per token = 2 × L × H × dₕ × b</code></pre>
        <p>
          Read it piece by piece. <code>2</code> is K and V — two vectors
          per head, not one. <code>L</code> is the number of layers: the
          cache is per layer, so a 32-layer model stores 32 copies of the
          pattern, one per layer. <code>H</code> is the number of
          attention heads <em>that have their own K and V</em>. In a
          plain multi-head model that is all the heads; in a model using
          grouped-query attention (Module 8 mentions the idea in passing
          for Qwen4), several query heads share one K/V head, so
          <code>H</code> here is the smaller KV-head count, not the query
          head count — sharing K/V heads is one of the cheapest ways to
          shrink the cache, because it divides this whole formula.
          <code>dₕ</code> is the head dimension: how many numbers each
          head&apos;s K or V vector holds, typically 64 or 128.
          <code>b</code> is the bytes per number: 2 bytes for the usual
          fp16/bf16 storage, 1 byte if the cache is quantized to INT8
          (see below). Multiply by the number of tokens in the context
          and you have the whole cache:
        </p>
        <pre className="formula"><code>cache bytes = 2 × L × H × dₕ × b × n</code></pre>
        <p>
          where <code>n</code> is the context length in tokens. Note
          what is <em>not</em> in the formula: the vocabulary size, the
          feed-forward width, and the total parameter count. The cache
          cares only about layers, heads, head dimension, precision, and
          context length. A model can have an enormous feed-forward
          network and it does not add a single byte to the cache, because
          the feed-forward network is per-token and stateless across
          positions — it keeps nothing between steps.
        </p>
        <p>
          Illustrative example — assume a model with L = 32 layers,
          H = 32 KV heads, dₕ = 128, and b = 2 bytes (bf16). Then bytes
          per token = 2 × 32 × 32 × 128 × 2 = 524,288 bytes, which is
          512 KiB per token. Half a megabyte for a single token sounds
          absurd until you remember it is 32 layers × 32 heads × 2
          vectors × 128 numbers, all stored. At a 4,096-token context
          the cache is 512 KiB × 4,096 = 2 GiB. At 32,768 tokens it is
          16 GiB. At 128,000 tokens it is 62.5 GiB — more than many GPUs
          have in total, for one conversation, before a single weight
          has been loaded. And that is one sequence: serve 16 users at
          32k tokens each and the caches alone need 256 GiB. This is the
          sense in which the KV cache, not the weights, is what runs out
          first at long contexts.
        </p>
        <h3>Why decoding is memory-bandwidth-bound</h3>
        <p>
          Module 5 stated the conclusion; here is the arithmetic behind
          it. Every decode step — every token after the first — has to
          do two things: run the new token through all the weights, and
          attend over the whole cached past. Running one token through
          the weights means loading every parameter of the model from
          GPU memory into the compute units: for a model with P
          parameters stored at b bytes each, that is P × b bytes moved,
          to produce a single token. The arithmetic that follows is
          small — roughly 2 × P multiply-adds for one token, a
          matrix-vector product rather than a matrix-matrix product.
          The ratio of arithmetic to bytes moved, the
          <strong>arithmetic intensity</strong>, is therefore about 2
          operations per byte: the processor does two flops and then
          waits for the next byte to arrive. A GPU can do far more
          arithmetic per second than its memory bus can deliver bytes,
          so the processor spends most of each decode step idle, waiting
          on memory. That is what &ldquo;memory-bandwidth-bound&rdquo;
          means: making the arithmetic faster would change nothing,
          because the arithmetic is not the bottleneck — the bytes are.
        </p>
        <p>
          Illustrative example — assume an 8B-parameter model at 2 bytes
          per parameter, so the weights are 16 GB, and assume a GPU that
          moves data from memory at 2 TB/s. One decode step must stream
          the 16 GB of weights, which takes 16 / 2,000 seconds = 8 ms,
          and no amount of extra compute speed shortens that: the
          ceiling is 1 / 0.008 = 125 tokens per second from the weights
          alone, before the cache is even read. Now add a 32,768-token
          cache from the example above — 16 GiB, roughly another 16 GB
          that must also be streamed every step, because attention over
          the past needs every cached key and value. That roughly doubles
          the step to ~16 ms and halves the ceiling to ~60 tokens per
          second. The weights are a fixed cost per step; the cache is a
          cost that grows with context length, so the longer the
          conversation, the slower each new token gets — not because the
          model is doing more thinking, but because it is hauling more
          memory through the bus on every step.
        </p>
        <p>
          The same arithmetic explains why batching helps decode so
          much. If 16 users&apos; tokens are generated together in one
          batch, the 16 GB of weights are loaded once and reused across
          all 16 tokens: the per-token weight cost falls by a factor of
          16. The caches do not share — each user has their own past —
          so the cache cost stays per-user, but the weight cost, which
          dominates at short contexts, is amortised. This is the central
          trick of LLM serving: decode is slow because each token pays
          the full price of loading the model, and batching is how you
          split that price.
        </p>
        <h3>Prefill vs decode: why the first token is slow and the rest are fast-ish</h3>
        <p>
          Generation has two phases with opposite bottlenecks, and the
          boundary between them is the first token. <strong>Prefill</strong>
          processes the whole prompt at once: all n prompt tokens go
          through the model together, as one big matrix multiplication,
          and the K and V for every prompt token are computed and stored
          in the cache in the process. The weights are loaded once and
          reused across all n tokens, so the arithmetic intensity is
          roughly n times higher than in decode — with a 1,000-token
          prompt, each weight byte does about 1,000 tokens&apos; worth
          of work instead of one token&apos;s. The bottleneck is now the
          arithmetic itself (and, for very long prompts, the n&sup2;
          attention work: 1,000 tokens means a million attention scores
          per head per layer), which is why prefill is
          <strong>compute-bound</strong>. It is slow in absolute terms —
          a long prompt can take seconds — but it is slow because the
          hardware is working at full tilt, not because it is waiting.
        </p>
        <p>
          <strong>Decode</strong> is everything after: one token at a
          time, each step reusing the cached K and V, each step paying
          the full weight-loading cost for a single token&apos;s worth of
          output. The per-token latency is usually much lower than the
          prefill time — milliseconds rather than seconds — which is why
          text seems to stream out quickly once it starts. But the
          <em>time to first token</em> is the prefill time, so the user
          experiences a pause before anything appears, and then a steady
          stream whose speed is capped by memory bandwidth and by the
          growing cache. Two practical consequences follow. First, a
          long prompt hurts twice: prefill is slow because the prompt is
          long, and every decode step afterwards is slower because the
          cache is large. Second, the two phases want different
          optimisations: prefill wants faster arithmetic and cheaper
          attention over long prompts; decode wants faster memory,
          smaller caches, and bigger batches.
        </p>
        <h3>Prompt caching and prefix caching: the second time is cheap</h3>
        <p>
          The cache has a property that serving systems exploit heavily:
          it is a function of the exact tokens so far. If two requests
          start with the same tokens — the same system prompt, the same
          few-shot examples, the same long document pasted into the
          context — then the K and V for that shared prefix are
          identical, and the second request can reuse the first
          request&apos;s cached prefix instead of recomputing it. This
          is <strong>prefix caching</strong> (often just called prompt
          caching): the expensive prefill is skipped for the shared part,
          and only the new tokens after the prefix are computed. A
          system prompt of a few thousand tokens that is attached to
          every request in an application stops being a per-request cost
          and becomes a one-time cost, amortised over every request that
          shares it.
        </p>
        <p>
          What breaks reuse is anything that changes a token early in
          the prompt. The reason is the layering: in the first layer, a
          token&apos;s K and V depend only on that token itself, so
          changing token 5 leaves tokens 1–4 untouched at layer 1. But
          from layer 2 onward, every token&apos;s representation has
          already mixed in information from the tokens before it through
          attention — so changing token 5 changes the K and V of token
          6, token 7, and everything after it, at every layer above the
          first. The cache is therefore reusable only up to the first
          difference: a shared prefix of 1,000 tokens followed by one
          different token reuses the first 1,000 tokens&apos; cache and
          recomputes everything after the change. In practice this
          means putting the stable, shared content first (system prompt,
          then documents, then the user&apos;s actual question last) so
          that the reusable prefix is as long as possible — and it is
          also why a per-user detail injected at the top of the prompt
          silently destroys caching for everything below it.
        </p>
        <h3>When the cache fills up: eviction policies</h3>
        <p>
          GPU memory is finite and the cache grows with every generated
          token, so a long conversation eventually hits the limit. When
          it does, something has to give, and the options are all
          trade-offs between memory and quality. The simplest is a
          <strong>sliding window</strong>: keep only the most recent
          W tokens and drop everything older. This bounds the cache at
          W tokens forever, and it works surprisingly well for
          conversation, because the recent past usually matters most —
          but the model genuinely forgets anything before the window,
          and a question about the start of a long document will fail.
          The next step up is dropping the oldest tokens but keeping the
          first few: it turns out the first tokens of a sequence attract
          a disproportionate share of attention — they act as
          &ldquo;<strong>attention sinks</strong>&rdquo; that later
          tokens attend to heavily, almost as a default — so discarding
          them damages output quality far more than their age would
          suggest. Keeping the first few tokens plus a sliding window of
          recent ones preserves most of the quality at a fraction of the
          memory. More selective policies score tokens by their
          accumulated attention and evict the lowest-scoring ones, which
          keeps the tokens the model actually looked at and drops the
          ones it ignored — better quality for the same budget, at the
          cost of tracking the scores. The common thread: eviction is
          lossy compression of the model&apos;s memory, and the policy
          is a bet about which past tokens the future will need.
        </p>
        <h3>Paged attention: the cache as virtual memory</h3>
        <p>
          There is a second, subtler waste in the naive cache: it is
          usually allocated as one contiguous block per sequence, sized
          for the maximum context length. A conversation that uses 200
          tokens of a 128,000-token reservation wastes almost all of its
          allocation, and the reserved-but-unused memory cannot be given
          to anyone else — the same fragmentation problem operating
          systems solved decades ago. <strong>Paged attention</strong>,
          introduced by vLLM, applies the OS answer: split the cache
          into fixed-size blocks, or pages — say 16 tokens per block —
          and allocate blocks on demand as the sequence grows. A short
          conversation holds a few blocks; a long one holds many; freed
          blocks go back to a pool for the next request. No sequence
          reserves memory it is not using, and the memory that used to
          sit idle inside over-large reservations becomes usable by
          other sequences.
        </p>
        <p>
          The price is indirection: attention can no longer assume the
          cache is one flat array, so it has to look up which blocks a
          sequence owns and read them in block order — a small bookkeeping
          cost per step, and a more complex attention kernel. The payoff
          is throughput: with fragmentation gone, far more sequences fit
          on one GPU at once, and the batching that makes decode cheap
          (above) can run at much larger batch sizes. Two bonuses fall
          out of the same design. Blocks can be shared between sequences
          with the same prefix — paged attention is what makes prefix
          caching cheap to implement, because sharing a prefix is just
          two sequences pointing at the same blocks. And blocks can be
          swapped to CPU memory when a sequence is idle and brought back
          when it resumes, which is how a server keeps many more
          conversations alive than fit in GPU memory at once.
        </p>
        <h3>KV-cache quantization: fewer bits per number</h3>
        <p>
          Module 8 covered quantizing the <em>weights</em>; the same
          idea applies to the cache, and here it pays off twice — the
          cache is both smaller and faster to stream, and streaming the
          cache is the decode bottleneck. Storing K and V in INT8
          instead of fp16 halves the bytes per number (b = 1 instead of
          2), halving the cache and roughly halving the time spent
          reading it per step; INT4 quarters it. The risk is precision:
          attention scores are dot products of keys, so a small rounding
          error in a key can shift which past tokens the model attends
          to, and the error compounds across layers. Keys are the
          awkward half of the pair: a few channels of the key vectors
          tend to have much larger magnitudes than the rest, so a single
          scale for a whole vector wastes most of its range on the
          outliers and crushes the small values — which is why practical
          KV quantization usually quantizes per channel, or per token,
          or treats K and V differently, rather than using one scale
          for everything. The trade-off is the familiar one from Module
          8: less memory and more speed, bought with a small quality
          loss that has to be measured, not assumed. Combined with
          grouped-query attention — fewer KV heads in the first place —
          quantization is how a model that would need 62.5 GiB of cache
          for a long context gets it down to something a single GPU can
          hold.
        </p>
        <h3>What this means for context windows</h3>
        <p>
          A long context window is advertised as a property of the
          model, but the cost of using it is mostly a property of the
          cache. The weights do not change when the context grows from
          4k to 1M tokens — the same parameters serve every length. What
          changes is the cache, which grows linearly with n (the formula
          above), and the attention work, which grows as n&sup2; unless
          the architecture avoids full attention (Module 8&apos;s Qwen4
          hybrid layers are one example). Take the illustrative model
          from above — 512 KiB per token at bf16:
        </p>
        <ul>
          <li>4,096 tokens: 2 GiB of cache.</li>
          <li>32,768 tokens: 16 GiB.</li>
          <li>128,000 tokens: 62.5 GiB.</li>
          <li>1,048,576 tokens (1M): 512 GiB — several whole GPUs&apos; worth of memory for one conversation, at full precision.</li>
        </ul>
        <p>
          Halve the precision to INT8 and each of those halves; use
          grouped-query attention with 8 KV heads instead of 32 and each
          quarters; do both and a 1M-token cache drops from 512 GiB to
          64 GiB. That stack of reductions — fewer KV heads, fewer bits,
          eviction, paging, prefix reuse — is what turns a context window
          from a number on a spec sheet into something a real server can
          actually serve. And it is the reason the KV cache deserves its
          own module: it is not an implementation detail of attention.
          At inference time, it is the thing that decides how long a
          conversation can run, how many users one GPU can serve, and
          how fast each new token arrives.
        </p>
        <KVCacheCalculator />
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>KV cache:</strong> the stored keys and values for all earlier tokens, in every layer and head, so each new token attends over the past without recomputing it.</li>
            <li><strong>Arithmetic intensity:</strong> operations done per byte moved from memory; low intensity means the step waits on memory, high intensity means it waits on arithmetic.</li>
            <li><strong>Prefill:</strong> processing the whole prompt at once to produce the first token; compute-bound, weights loaded once and reused across all prompt tokens.</li>
            <li><strong>Decode:</strong> generating each subsequent token one at a time; memory-bandwidth-bound, the full weights and the whole cache are streamed per token.</li>
            <li><strong>Time to first token (TTFT):</strong> the delay before the first token appears, dominated by prefill.</li>
            <li><strong>Grouped-query attention (GQA):</strong> several query heads share one K/V head, shrinking the cache by the sharing factor.</li>
            <li><strong>Prefix caching:</strong> reusing the cached K/V of a shared prompt prefix across requests, so only the new tokens are computed.</li>
            <li><strong>Attention sink:</strong> an early token (usually one of the first few) that later tokens attend to heavily, so evicting it hurts quality disproportionately.</li>
            <li><strong>Sliding window:</strong> an eviction policy that keeps only the most recent W tokens and drops everything older.</li>
            <li><strong>Paged attention:</strong> storing the cache in fixed-size blocks allocated on demand, like OS virtual memory, to eliminate fragmentation and raise throughput.</li>
            <li><strong>KV-cache quantization:</strong> storing K and V in fewer bits (INT8/INT4), halving or quartering cache size and read time at some cost in precision.</li>
            <li><strong>Cache eviction:</strong> discarding stored K/V entries when the cache fills up; a trade-off between memory and output quality.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
          <button type="button" className="secondary" onClick={() => goTo('multimodal')}>← 10. Multimodality</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('evaluation')}>Next: 12. Evaluation →</button>
          </nav>
        </>
      )}
      {view === 'evaluation' && (
        <>
<section className="module" id="evaluation">
        <p className="kicker">Module 12</p>
        <h2>How do you know a model is good? Evaluation</h2>
        <p>
          Every claim about a model — &ldquo;smarter&rdquo;,
          &ldquo;better at coding&rdquo;, &ldquo;safer&rdquo; — is a
          claim about a measurement, and measurements can be gamed,
          misread, or quietly rigged by their own setup. This module is
          about the measurement itself: what a benchmark is, how an eval
          actually runs, why the same model scores differently under
          different conditions, and what a leaderboard number does and
          does not prove about a model doing real work. Module 6
          introduced evals in the agent context — a fixed task set with a
          scoring rule, re-run on every change, with exact match, rubric
          scoring, and LLM-as-judge as the three scoring rules, and
          pass@1 as the honest number for a deployed agent. This module
          goes much deeper: it is the whole machinery behind that
          paragraph.
        </p>
        <p>
          The stakes are practical, not academic. If you build with LLMs
          (Module 7), you will choose between models, choose between
          prompts, and decide whether a change helped or hurt — and every
          one of those decisions rests on an eval. A bad eval does not
          just give you a wrong number; it gives you a wrong number with
          the authority of a number, which is worse than no number at
          all. The skill this module teaches is reading a benchmark score
          the way an engineer reads a measurement: knowing what was
          actually measured, under what conditions, and how much noise
          is in it.
        </p>
        <h3>What a benchmark is</h3>
        <p>
          A <strong>benchmark</strong> is a fixed set of prompts with
          known right answers, run identically on every model being
          compared. Fixed matters: if every model faces the same
          questions, the same instructions, and the same scoring, then
          differences in score are differences between the models, not
          differences between the tests. That is the whole point of
          freezing the test — comparability. A benchmark is, in effect, a
          standardised exam: same questions, same marking scheme, same
          conditions, so the results can be ranked.
        </p>
        <p>
          But freezing the test has a cost, and it is worth naming
          plainly: a benchmark freezes what &ldquo;good&rdquo; means.
          The moment a test is fixed, it can only measure the abilities
          its questions happen to exercise, in the format its questions
          happen to use. A model that is genuinely better at the messy,
          open-ended work a user actually wants may score worse than a
          model that is merely better at the benchmark&apos;s particular
          format — short questions, one right answer, no follow-ups, no
          tools. The test is a proxy for the thing you care about, and a
          proxy is not the thing. Everything else in this module is, in
          one way or another, about the gap between the proxy and the
          thing.
        </p>
        <p>
          The most common score a benchmark reports is
          <strong> accuracy</strong>: the fraction of questions answered
          correctly.
        </p>
        <pre className="formula"><code>accuracy = correct / total</code></pre>
        <p>
          Read it symbol by symbol: <em>correct</em> is the number of
          test items the model answered right, under the benchmark&apos;s
          scoring rule; <em>total</em> is the number of test items it
          was given. The result is a fraction between 0 and 1, usually
          reported as a percentage. Illustrative example: a model that
          answers 70 of 100 questions correctly has accuracy 70 / 100 =
          0.70, or 70%. The formula is trivial; everything interesting
          about a benchmark score lives in what counts as
          &ldquo;correct&rdquo; — the scoring rule — and in how the
          questions were chosen. Two benchmarks can both report
          &ldquo;accuracy&rdquo; and mean very different things by it,
          because one counts an exact string match and the other counts a
          judge model&apos;s approval.
        </p>
        <h3>How an eval actually runs: the harness</h3>
        <p>
          Nobody runs a benchmark by hand. An <strong>eval
          harness</strong> is the program that runs it: it takes the test
          items, formats each one into a prompt, sends the prompt to the
          model, collects the output, applies the scoring rule, and
          aggregates the results. The harness is not a neutral pipe. Every
          choice it makes — how the question is worded, what examples
          precede it, what sampling settings are used — changes the
          score, sometimes by a lot. Two harnesses running the
          &ldquo;same&rdquo; benchmark can report different numbers for
          the same model, and both can be correct about what they ran.
        </p>
        <p>
          The first harness choice is <strong>prompt formatting</strong>.
          A multiple-choice question can be presented as
          &ldquo;Answer A, B, C, or D&rdquo;, or as &ldquo;write the
          answer in full&rdquo;, or with the options in a different
          order — and models are sensitive to all of it. A model that
          scores 70% when asked to answer with a single letter may score
          differently when asked for the full answer text, because the
          task as the model experiences it is not the same: the tokens it
          must produce, and therefore the distribution it samples from
          (Module 1), are different. Formatting is part of the test,
          whether or not anyone intended it to be.
        </p>
        <p>
          The second choice is <strong>few-shot versus
          zero-shot</strong>. A zero-shot eval gives the model the
          question cold, with no examples. A few-shot eval prefixes a
          handful of worked examples — typically five — showing the
          question format and the expected answer format, before the real
          question. Few-shot usually scores higher, because the examples
          teach the model the format: what a good answer looks like, how
          much working to show, when to stop. That is not cheating; it is
          measuring a different thing. Zero-shot measures what the model
          does with no guidance, which is closer to how a casual user
          interacts with it. Few-shot measures what the model can do once
          the format is clear, which is closer to how a careful developer
          will use it. Neither is the &ldquo;true&rdquo; score. A result
          is only meaningful with its shot count attached.
        </p>
        <p>
          The third choice is <strong>sampling settings</strong> —
          temperature and top-p from Module 5. A benchmark scored with
          greedy decoding (temperature 0, always the top token) measures
          the model&apos;s single best guess. The same benchmark scored
          with temperature 0.7 measures a random draw from the model, and
          re-running it gives a different score each time. That is why
          serious evals use greedy decoding, or fix the temperature and
          report it: sampling adds noise, and noise in the measurement
          hides real differences between models. It is also why
          pass@k — defined in Module 6 and derived below — exists at
          all: when sampling is part of the task, you need a metric that
          says so explicitly, instead of pretending a sampled score is a
          deterministic one.
        </p>
        <p>
          The rule that follows from all of this: <strong>eval results
          are only comparable under identical conditions</strong> — same
          prompt format, same shot count, same sampling settings, same
          scoring rule, same harness version. A leaderboard that mixes
          results run under different conditions is not a ranking; it is
          a pile of numbers that happen to share a column heading. When
          you read a benchmark score, the first question is never
          &ldquo;how high is it?&rdquo; It is &ldquo;under what
          conditions was it measured, and were the other models measured
          under the same ones?&rdquo;
        </p>
        <h3>Accuracy is noisy: the standard error of a score</h3>
        <p>
          Even under identical conditions, a benchmark score is an
          estimate, not an exact quantity — because a benchmark is a
          sample of questions, and a different sample would give a
          different score. The uncertainty shrinks as the test gets
          bigger, and it can be quantified. If a model&apos;s true
          accuracy on the underlying ability is p, and the benchmark has
          N questions, the <strong>standard error</strong> of the
          measured accuracy is:
        </p>
        <pre className="formula"><code>SE = sqrt(p × (1 − p) / N)</code></pre>
        <p>
          Read it symbol by symbol: <em>p</em> is the measured accuracy
          as a fraction (0.70, not 70%); <em>1 − p</em> is the fraction
          answered wrong; <em>p × (1 − p)</em> is the variance of a
          single yes/no question — largest when p is near 0.5, where the
          outcome is most uncertain, and smallest near 0 or 1, where the
          model almost always gets it right or wrong; dividing by
          <em>N</em>, the number of questions, says the average over more
          questions is steadier; and the square root converts the variance
          back into the same units as the accuracy itself, a fraction. A
          rough 95% confidence interval is the measured accuracy plus or
          minus about 1.96 × SE — the range the true accuracy plausibly
          sits in. Illustrative example: a model scoring p = 0.70 on N =
          100 questions has SE = sqrt(0.70 × 0.30 / 100) = sqrt(0.0021)
          ≈ 0.046, so the 95% interval is roughly 0.70 ± 0.09, or 61% to
          79%. On N = 1,000 questions the same 70% gives SE ≈ 0.014, an
          interval of about 67% to 73%. The lesson: on a 100-question
          benchmark, a 3-point lead between two models is noise, not a
          victory. Small benchmarks cannot resolve small differences, and
          most headline &ldquo;beats model X by 2 points&rdquo; claims
          are exactly that small.
        </p>
        <h3>Benchmark families: what each one measures</h3>
        <p>
          Benchmarks cluster into families by the ability they target.
          Knowing the family tells you what a good score proves — and
          what it does not. The families below are described by what they
          measure; no scores are quoted, because a score without its
          conditions is the least informative part.
        </p>
        <p>
          <strong>Knowledge benchmarks</strong> (MMLU-style) ask
          multiple-choice questions across many subjects — science,
          history, law, medicine, and more — testing what the model
          retained from training. A good score proves the model stored a
          lot of facts and can retrieve the right one when prompted in
          this format. It does not prove the model understands the
          subject, can apply the knowledge to a new problem, or knows
          when it does not know: multiple-choice lets a model recognise
          the right answer among four options without ever being able to
          produce it from scratch, and a lucky guess still counts.
        </p>
        <p>
          <strong>Reasoning and maths benchmarks</strong> (GSM8K-style)
          ask multi-step word problems with a single numerical answer,
          graded by exact match on the final number. A good score proves
          the model can carry a chain of arithmetic steps without losing
          track — which is a genuine reasoning signal, since one wrong
          step anywhere breaks the answer. It does not prove general
          reasoning ability: the problems are short, cleanly stated, and
          self-contained, with all the needed information given and
          nothing irrelevant included. Real reasoning is usually the
          opposite — long, ambiguous, and missing information.
        </p>
        <p>
          <strong>Coding benchmarks</strong> (HumanEval-style) give the
          model a function signature and a description, and grade the
          generated code by running hidden unit tests against it. A good
          score proves the model can write short, correct functions to a
          specification — and the grading is unusually honest, because
          code either passes the tests or it does not. It does not prove
          the model can build software: real coding is reading an
          existing codebase, choosing between designs, debugging a
          failure you have never seen, and writing code someone else
          will maintain. A benchmark function is a few dozen lines with
          no legacy code and no user to satisfy.
        </p>
        <p>
          <strong>Long-context benchmarks</strong> test whether a model
          can use information buried far back in a long input — the
          classic form is a &ldquo;needle in a haystack&rdquo; test, where
          one fact is hidden in a large document and the model must find
          and use it. A good score proves the model can attend to distant
          tokens (the expensive capability from Module 5) instead of
          effectively ignoring the middle of its context. It does not
          prove the model can reason over a long document: finding one
          fact is easier than synthesising ten facts scattered through a
          report, and a model can pass the needle test while still losing
          track of an argument that spans chapters.
        </p>
        <p>
          <strong>Agentic and tool-use evals</strong> give the model a
          real task in an environment — fix a bug in a repository, use
          tools to gather information, complete a multi-step workflow —
          and grade the outcome, not the text. (SWE-bench-style evals, for
          example, use real software issues from real repositories and
          check whether the model&apos;s fix passes the project&apos;s own
          tests.) A good score here proves more than any of the families
          above, because the task is end-to-end: planning, tool use,
          error recovery, and a checkable result. It does not prove
          reliability in deployment, for the pass@1 reason from Module 6:
          an agent that solves a task once in five tries looks good on
          pass@5 and is unusable for a user who gets one try.
        </p>
        <p>
          <strong>Safety evals</strong> probe refusal and harm: does the
          model refuse requests for disallowed content, does it resist
          jailbreaks that try to talk it out of refusing, does it avoid
          generating biased or misleading output? A good score proves the
          model behaves well on the tested prompts. It does not prove the
          model is safe: safety evals test the attacks their authors
          thought of, and attackers think of new ones continuously. A
          safety score is a lower bound on failure — it shows the model
          fails at least this often on these prompts — not a certificate
          that it will behave in the wild.
        </p>
        <h3>pass@k, precisely</h3>
        <p>
          Module 6 defined pass@1 as the fraction of tasks solved on the
          first attempt. The general form, pass@k, is the fraction of
          tasks the model solves within k attempts — and the honest way
          to estimate it from n sampled attempts, of which c are correct,
          is:
        </p>
        <pre className="formula"><code>pass@k = 1 − C(n − c, k) / C(n, k)</code></pre>
        <p>
          Read it symbol by symbol: <em>n</em> is the number of attempts
          sampled for one task; <em>c</em> is how many of those attempts
          were correct; <em>k</em> is the number of attempts you are
          allowing; <em>C(a, b)</em> is the binomial coefficient
          &ldquo;a choose b&rdquo;, the number of ways to pick b items
          from a. The fraction C(n − c, k) / C(n, k) is the probability
          that k attempts drawn at random from the n are <em>all</em>
          drawn from the n − c wrong ones — that is, the probability of
          failing k times in a row. Subtracting from 1 gives the
          probability of succeeding at least once within k attempts.
          Illustrative example: for one task you sample n = 10 attempts
          and c = 4 are correct, so 6 are wrong. For k = 2: C(6, 2) = 15
          and C(10, 2) = 45, so pass@2 = 1 − 15 / 45 = 1 − 0.33 ≈ 0.67.
          The model solves this task within two tries about two-thirds of
          the time — even though its single-try success rate, pass@1 =
          c / n, is only 0.40. That gap is the point: pass@k grows with
          k by construction, so a pass@5 or pass@10 number flatters any
          model that is unreliable but occasionally lucky. When you see a
          pass@k score, the k is as important as the number, and pass@1
          is the one that matches what a user experiences.
        </p>
        <h3>Contamination: when the test leaks into the training data</h3>
        <p>
          A benchmark only measures generalisation — what the model can
          do on questions it has not seen — if the model genuinely has
          not seen them. <strong>Contamination</strong> is test data
          leaking into training data: benchmark questions, or near copies
          of them, end up in the trillions of tokens the model is trained
          on. When that happens the benchmark stops measuring ability and
          starts measuring memory. The model is not solving the question;
          it is recalling the answer, the way a student who has seen the
          exam paper in advance is not demonstrating knowledge.
        </p>
        <p>
          The effect is inflation, and it is invisible from the score
          alone: a contaminated model looks smarter than it is, on
          exactly the benchmark everyone is watching, and the inflation
          is largest for the most famous benchmarks — the ones most likely
          to appear on the public internet, in training corpora, and in
          other models&apos; outputs that get scraped into the next round
          of training data. A new model topping a leaderboard may have
          learned more, or it may simply have memorised more of the test.
          The score cannot tell you which.
        </p>
        <p>
          Detection starts with the simplest check: <strong>n-gram
          overlap</strong> — counting how many short word sequences from
          the test set also appear in the training data. If a test
          question&apos;s distinctive phrases show up verbatim in
          training, that question is contaminated. The overlap rate is
          just a fraction:
        </p>
        <pre className="formula"><code>overlap rate = shared n-grams / total n-grams in the test set</code></pre>
        <p>
          Read it symbol by symbol: <em>shared n-grams</em> counts the
          test set&apos;s n-grams — sequences of n consecutive words —
          that also occur in the training data; <em>total n-grams in the
          test set</em> is the denominator, all such sequences in the
          test. Illustrative example: if 200 of a test set&apos;s 1,000
          8-grams appear in the training data, the overlap rate is 200 /
          1,000 = 0.20. A high rate does not prove the model memorised
          the answers — common phrases overlap by chance — but it flags
          the questions to investigate, and any question whose full text
          appears in training should be treated as compromised. Two
          stronger defences exist. <strong>Canary strings</strong> are
          unique, nonsense strings planted in a benchmark&apos;s text
          (for example, a random-looking token sequence in the
          dataset&apos;s documentation) so that anyone training on web
          data can check whether the canary — and therefore the benchmark
          — ended up in their training set. And <strong>held-out fresh
          tests</strong> are evals kept private and written after the
          model&apos;s training cutoff, so the model cannot have seen
          them at all: a model that scores well on a public benchmark but
          badly on a fresh private one is a model whose public score was
          inflated, by contamination or by overfitting to the test&apos;s
          quirks. This is why fresh, private evals matter more than
          famous ones: a test the model could not have memorised is the
          only test that measures what it can actually do.
        </p>
        <h3>LLM-as-judge: a strong model grading the rest</h3>
        <p>
          Exact match cannot grade an essay, a summary, or a
          conversation — there is no single right string to compare
          against. Rubric scoring (Module 6) can, but a human grading
          thousands of open-ended answers is slow and expensive. So evals
          increasingly use <strong>LLM-as-judge</strong>: a strong model,
          prompted with the task, the expected answer, and a scoring
          instruction, rates the output — often as a score, or as a
          pairwise choice between two models&apos; answers. It scales to
          exactly the open-ended tasks nothing else can grade. It also
          inherits the judge model&apos;s biases, and those biases are
          systematic, not random, so they do not average out.
        </p>
        <p>
          The biases worth knowing by name: <strong>self-preference</strong>
          — a judge tends to prefer answers written in its own style,
          which flatters models from the same family as the judge and
          penalises different ones; <strong>length bias</strong> — judges
          tend to prefer longer answers, mistaking verbosity for quality,
          so a model that pads its output gains points it did not earn;
          and <strong>position bias</strong> in pairwise comparisons —
          when shown two answers, a judge favours the one presented first
          (or second) regardless of content. Position bias is easy to
          test for: run the same comparison with the order swapped, and
          count how often the verdict flips. A judge that changes its
          mind when the order changes is not judging content.
        </p>
        <p>
          The defence is <strong>calibration</strong>: before trusting a
          judge, grade a sample of outputs by hand, grade the same sample
          with the judge, and measure the agreement — the fraction where
          judge and human give the same verdict, and, for pairwise
          comparisons, whether the judge&apos;s disagreements are random
          or skewed toward one model, one style, or one position. A judge
          that agrees with humans 90% of the time on a calibration sample
          is a usable instrument; a judge nobody has checked is a
          rumour. And even a calibrated judge is a proxy: human evals
          remain the ground truth for open-ended quality, because only a
          human can say whether an answer was actually helpful, clear, or
          right in the way the task needed. LLM-as-judge is how you scale
          evaluation; human evaluation is how you know the scaling meant
          anything.
        </p>
        <h3>What benchmark scores do and don&apos;t measure</h3>
        <p>
          Step back and compare the shape of a benchmark with the shape
          of real work. Benchmarks are short, clean, and single-turn: one
          question, one answer, no ambiguity, no follow-up, no tools, no
          user changing their mind halfway through. Real work is messy,
          multi-turn, and tool-using: a vague request, a clarifying
          question, a wrong first attempt, a document to read, a tool
          that returns an error, a user who meant something slightly
          different from what they typed. A model can be excellent at the
          first shape and poor at the second, because the second demands
          things the first never tests — recovering from its own
          mistakes, asking what is unclear instead of guessing, keeping
          track of a goal across twenty exchanges. The benchmark measures
          a slice of capability under ideal conditions; deployment
          measures the whole capability under adversarial ones, where the
          adversary is an ordinary user with a complicated request.
        </p>
        <p>
          The deeper problem has a name: <strong>Goodhart&apos;s
          law</strong> — &ldquo;when a measure becomes a target, it
          stops being a good measure.&rdquo; Once a benchmark becomes the
          target — the number in the launch announcement, the row on the
          leaderboard — every incentive points at raising that number,
          not at improving the underlying ability. Training data gets
          tuned toward the benchmark&apos;s style; prompts get optimised
          for its format; borderline design choices get made in the
          benchmark&apos;s favour. None of this is necessarily cheating,
          and some of it is legitimate optimisation. But the result is the
          same: the score rises faster than the ability it was supposed
          to measure, and the benchmark&apos;s power to discriminate
          between good and bad models decays. This is the same dynamic as
          teaching to the test in schools, and it ends the same way — a
          system that is very good at the test and less good at the thing
          the test was for.
        </p>
        <p>
          That is why a model can top a leaderboard and still fail at a
          job. The leaderboard rewards the benchmark&apos;s slice of
          behaviour, measured under the benchmark&apos;s conditions, on
          questions the model may have seen, graded by a rule that may
          flatter its style. The job rewards everything else: handling
          the request the benchmark never asked, in the format the user
          actually used, on the first try, without a retry. Neither fact
          contradicts the other. The mistake is treating the leaderboard
          as a verdict on the model instead of what it is — one
          measurement, of one slice, under one set of conditions, with a
          confidence interval around it.
        </p>
        <h3>Training loss is not a quality measure</h3>
        <p>
          Module 1 defined the training objective precisely: cross-entropy
          loss, the model&apos;s average surprise at the true next token,
          and perplexity, its exponentiated form. Loss is an excellent
          training signal — it is differentiable, it is cheap to compute
          over trillions of tokens, and driving it down is what forces
          the model to learn. But it is not a user-facing quality measure,
          and it was never meant to be. Loss is measured on training-like
          text, predicting the next token of documents the model may have
          seen before; a user&apos;s experience is answering a question,
          writing code, or holding a conversation — tasks where the right
          output is not the most probable next token of some document,
          but the most helpful response to a person. A model with lower
          loss is usually a better model, because the abilities that
          reduce loss overlap with the abilities users want. &ldquo;Usually&rdquo;
          is doing a lot of work in that sentence: loss cannot tell you
          whether the model refuses safely, follows instructions, admits
          uncertainty, or writes code that passes tests. That is what
          evals are for. Loss tells you how well the model predicts text;
          benchmarks — with all their flaws — are the attempt to measure
          how well it does jobs.
        </p>
        <h3>How to read a leaderboard</h3>
        <p>
          Put it together as a checklist, for the next time a launch
          announcement quotes a number. First, <em>what was
          measured</em> — which benchmark family, and does it resemble
          the task you actually care about? Second, <em>under what
          conditions</em> — same prompt format, shot count, sampling
          settings, and harness for every model, or a mix? Third,
          <em>how big is the test</em> — is the gap between the top two
          models larger than the standard error, or is it noise on a
          hundred questions? Fourth, <em>could the model have seen the
          test</em> — is the benchmark public and old, and is there a
          fresh private eval to corroborate it? Fifth, <em>who graded
          it</em> — exact match, rubric, or an LLM judge, and if a judge,
          was it calibrated against humans? And finally, <em>what does
          the number leave out</em> — multi-turn behaviour, tool use,
          reliability on the first try, safety under attack? A score that
          survives all six questions is worth trusting. Most scores
          survive about three — which is not a reason to ignore
          benchmarks, but a reason to treat them as one instrument among
          several, and to build your own eval (Module 6&apos;s discipline:
          a fixed task set from your own real work, run the same way
          every time) before you believe a leaderboard about the job you
          actually need done.
        </p>
        <EvalSettingsExplorer />
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Benchmark:</strong> a fixed set of prompts with known right answers, run identically on every model so scores are comparable.</li>
            <li><strong>Eval harness:</strong> the program that runs a benchmark — formatting prompts, calling the model, scoring outputs, aggregating results.</li>
            <li><strong>Zero-shot:</strong> evaluating with no examples before the question; measures unguided behaviour.</li>
            <li><strong>Few-shot:</strong> evaluating with a handful of worked examples prefixed; measures what the model can do once the format is clear.</li>
            <li><strong>Accuracy:</strong> correct / total; the fraction of test items answered right under the benchmark&apos;s scoring rule.</li>
            <li><strong>Standard error (SE):</strong> sqrt(p × (1 − p) / N); the uncertainty in a measured accuracy from testing only N questions.</li>
            <li><strong>Confidence interval:</strong> roughly the measured accuracy ± 1.96 × SE; the range the true accuracy plausibly sits in.</li>
            <li><strong>pass@k:</strong> the fraction of tasks solved within k attempts; pass@1 is the single-try rate a user actually experiences.</li>
            <li><strong>Contamination:</strong> test data leaking into training data, so a benchmark measures recall instead of generalisation.</li>
            <li><strong>N-gram overlap:</strong> the fraction of a test set&apos;s n-grams that also appear in training data; a first check for contamination.</li>
            <li><strong>Canary string:</strong> a unique nonsense string planted in a benchmark so its presence in training data can be detected.</li>
            <li><strong>Held-out fresh test:</strong> an eval kept private and written after a model&apos;s training cutoff, so the model cannot have seen it.</li>
            <li><strong>LLM-as-judge:</strong> a strong model grading outputs; scalable for open-ended tasks, but biased and needing calibration.</li>
            <li><strong>Self-preference:</strong> a judge model favouring answers in its own style, flattering models from its own family.</li>
            <li><strong>Length bias:</strong> a judge favouring longer answers, mistaking verbosity for quality.</li>
            <li><strong>Position bias:</strong> a judge favouring whichever answer is presented first (or second) in a pairwise comparison.</li>
            <li><strong>Calibration:</strong> checking a judge against human grades on a sample before trusting it, and measuring the agreement.</li>
            <li><strong>Goodhart&apos;s law:</strong> when a measure becomes a target, it stops being a good measure.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
            <button type="button" className="secondary" onClick={() => goTo('kv-cache')}>← 11. KV cache deep dive</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('interpretability')}>Next: 13. Interpretability →</button>
          </nav>
        </>
      )}
      {view === 'interpretability' && (
        <>
      <section className="module" id="interpretability">
        <p className="kicker">Module 13</p>
        <h2>Opening the black box: interpretability</h2>
        <p>
          A trained model is billions of numbers. You can run it, measure
          it, benchmark it — Module 12 was entirely about that — but
          &ldquo;why did it say that?&rdquo; usually has no answer. The
          weights are there to be inspected, in principle, but a weight
          matrix is not an explanation: knowing that parameter 4,102,773,911
          equals 0.0317 tells you nothing about what the model is doing.
          Interpretability is the attempt to change that: to describe what
          happens inside a model in terms a human can actually read.
        </p>
        <p>
          Why bother, if the model already works? Three reasons, in
          increasing order of ambition. First, debugging: when a model
          hallucinates, or refuses a harmless request, or suddenly gets
          worse after fine-tuning, you want to know <em>where</em> the
          behaviour comes from, not just that it happened. Second, safety:
          a model that behaves well on every test you run might still be
          hiding something — a goal it does not state, a shortcut it
          learned, a trigger nobody has tried yet — and you cannot test
          for what you cannot imagine. Third, control: if you understood
          the inside, you could steer a model the way you steer a program,
          by turning a dial, instead of retraining it or hoping a prompt
          does the job. None of these is solved. But the field has moved,
          in the last few years, from &ldquo;impossible in principle&rdquo;
          to &ldquo;hard, and sometimes demonstrably working&rdquo;.
        </p>
        <h3>Two kinds of interpretability: behavioral and mechanistic</h3>
        <p>
          The first split in the field is between studying a model from
          the outside and studying it from the inside.{' '}
          <strong>Behavioral interpretability</strong> treats the model as
          a black box and probes it: vary the input, watch the output
          change, map out where it breaks. Feed it the same question with
          one word changed; give it a task in a language it barely knows;
          ask it to do something slightly outside its training
          distribution and see what fails first. This is the psychology
          approach — you learn what the system does, and under what
          conditions, without ever opening it up. It is cheap, it works on
          any model including ones you do not own, and it is the only
          approach that scales to models you can only reach through an
          API. Its limit is that it can only ever tell you{' '}
          <em>that</em> a behaviour exists, never <em>how</em> the model
          produces it — and it can miss behaviours entirely if you never
          think to test for them.
        </p>
        <p>
          <strong>Mechanistic interpretability</strong> is the
          reverse-engineering approach: open the model up and try to
          describe the computation its weights actually implement, in
          human-understandable terms. The ambition is to go from
          &ldquo;these billions of numbers produce good text&rdquo; to
          &ldquo;this part of the network detects X, passes it to that
          part, which uses it to do Y&rdquo; — a wiring diagram with
          labels, like a circuit schematic. It is much harder, it needs
          full access to the weights, and the honest state of the art is
          that nobody has a complete wiring diagram of a frontier model.
          But the results it has produced — the rest of this module — are
          the closest thing the field has to reading a model&apos;s mind.
          The two approaches are complementary, not rivals: behavioural
          probing tells you what is worth explaining, and mechanistic work
          tries to explain it.
        </p>
        <h3>Features, not neurons</h3>
        <p>
          The first surprise of mechanistic interpretability is that the
          natural unit of understanding is not the neuron. A{' '}
          <strong>feature</strong> is a property of the input that the
          model represents internally — &ldquo;this text is French&rdquo;,
          &ldquo;this code has a bug&rdquo;, &ldquo;this is the Golden
          Gate Bridge&rdquo;. You might expect each feature to live in one
          neuron, the way you might expect each file to live in one folder.
          It does not. A single neuron typically fires for many unrelated
          features: the same neuron might light up for French text, for
          HTML tags, and for mentions of bridges. That is{' '}
          <strong>polysemanticity</strong> — one neuron, many meanings —
          and it is the default, not the exception. Looking at individual
          neurons is therefore like trying to read a book by looking at
          individual letters: the letters are real, but the meaning lives
          at a different level.
        </p>
        <p>
          Polysemanticity is not sloppiness; it is a consequence of
          arithmetic. A model has far more features worth representing
          than it has neurons to represent them with. This is{' '}
          <strong>superposition</strong>: the model stores many more
          features than it has dimensions, by cramming them together so
          that features share neurons. The compression intuition is the
          key. Suppose a layer has d neurons — its activations are vectors
          in d-dimensional space — and the model wants to represent m
          features, with m much larger than d. If features were stored as
          separate, perpendicular directions (one neuron per feature), you
          could fit at most d of them. But directions do not have to be
          perpendicular: in d dimensions you can fit far more than d
          directions if you allow them to overlap at slight angles, like
          many lines through the same point in space, each pointing a
          slightly different way. The model does exactly that. Each
          feature becomes a <em>direction</em> in activation space, and
          many such directions coexist in the same d neurons, overlapping
          and interfering with each other.
        </p>
        <p>
          Why does that work at all, rather than dissolving into noise?
          Because features are <strong>sparse</strong>: on any given input,
          most features are absent. A token about French cooking does not
          need the bridge feature, the Python-bug feature, or the
          neuroscience feature, so those directions sit near zero and do
          not interfere. Interference only matters when two features that
          overlap are active at the same time, and the model can afford to
          let that happen rarely. The toy-model result that made this
          precise is Anthropic&apos;s &ldquo;Toy Models of
          Superposition&rdquo; (Elhage et al., 2022): when features are
          sparse, a network trained to represent m features in d &lt; m
          dimensions learns to do it by superposition, and the sparser the
          features, the more of them it can cram in. Illustrative example:
          a layer with 512 neurons might represent tens of thousands of
          features, with only a few dozen active for any one token — the
          ratio of features to neurons is not 1:1 but more like 100:1, and
          it works because almost all of those features are silent almost
          all of the time.
        </p>
        <p>
          Superposition is also why naive inspection fails. If you look
          for &ldquo;the French neuron&rdquo;, you will not find it: the
          French direction is smeared across many neurons, and each of
          those neurons also participates in other directions. The
          representation is distributed, and the unit you want — the
          feature — is a direction, not a cell. That reframes the whole
          problem: interpretability is not about labelling neurons, it is
          about finding the directions.
        </p>
        <h3>Sparse autoencoders: untangling superposition</h3>
        <p>
          The main tool for finding those directions is the{' '}
          <strong>sparse autoencoder</strong> (SAE). The idea is to train
          a second, small network whose only job is to re-express the
          first model&apos;s activations in a cleaner form. Take the
          activation vector x at some layer of the model — a dense vector
          of d numbers, with features superimposed in it. Feed it through
          an encoder into a much wider layer with m &gt;&gt; d units, then
          decode it back to a reconstruction x̂ that should match x as
          closely as possible. The catch, and the whole point, is a
          sparsity penalty: on any input, only a few of the m units are
          allowed to be active. The network is forced to explain each
          activation as a combination of a small number of units, and the
          units it learns turn out — remarkably often — to be single-meaning
          features.
        </p>
        <pre className="formula"><code>x̂ = W_dec · f + b_dec,   f = ReLU(W_enc · x + b_enc),   minimise ||x − x̂||² + λ · ||f||₁</code></pre>
        <h3>Reading the formula, piece by piece</h3>
        <p>
          <strong>x</strong> is the activation vector you want to
          understand — the model&apos;s internal state at one layer, for
          one token. <strong>W_enc</strong> and <strong>b_enc</strong> are
          the encoder&apos;s learned weight matrix and bias: they map x
          into the wider feature layer. <strong>f</strong> is the feature
          vector — m numbers, one per learned feature — and the{' '}
          <strong>ReLU</strong> (max(0, ·)) means a feature&apos;s
          activation is either zero or positive, never negative: a feature
          is either present, to some degree, or absent. That matches the
          intuition that a feature is a thing the input either has or does
          not have.{' '}
          <strong>W_dec</strong> and <strong>b_dec</strong> are the
          decoder&apos;s weights and bias, mapping the feature vector back
          to a reconstruction <strong>x̂</strong> of the original
          activation. Each column of W_dec is the <em>direction</em> in
          activation space that one feature corresponds to — that is the
          sense in which the SAE finds directions.
        </p>
        <p>
          The loss has two terms. <strong>||x − x̂||²</strong> is the
          reconstruction error: the squared distance between the original
          activation and the reconstruction. Minimising it alone would be
          trivial — the SAE could just copy x through — so the second term
          does the real work. <strong>λ · ||f||₁</strong> is the sparsity
          penalty: ||f||₁ is the sum of the absolute values of the feature
          activations (the L1 norm), and <strong>λ</strong> (lambda) sets
          how much you pay for using features. Because ReLU makes every
          activation non-negative, the L1 norm is just the total amount of
          feature activation, and penalising it pushes the SAE to explain
          each x with as few active features as possible. λ is the dial
          that trades reconstruction quality against cleanliness: turn it
          up and you get fewer, purer features but a worse reconstruction;
          turn it down and the reconstruction improves but features start
          smearing together again. The SAE is not part of the model — it
          is a microscope pointed at the model, trained after the fact on
          activations the model produces while running ordinary text.
        </p>
        <p>
          The decisive question was whether this works on a real,
          production-scale model, or only on toy networks. In May 2024
          Anthropic answered it with &ldquo;Scaling Monosemanticity:
          Extracting Interpretable Features from Claude 3 Sonnet&rdquo;
          (Templeton et al., 2024). They trained SAEs on the middle-layer
          residual stream of Claude 3 Sonnet — Anthropic&apos;s
          medium-sized production model at the time — with dictionaries of
          about 1 million, 4 million, and 34 million features. The results
          were striking in both directions: the features were genuinely
          interpretable, and the sparsity held up at scale. Fewer than 300
          features were active per token on average, even in the 34-million
          dictionary, and the reconstructions explained at least 65% of
          the variance in the activations — the SAE was capturing most of
          what the layer was doing, with a tiny fraction of its dictionary.
        </p>
        <p>
          The features themselves read like a conceptual map of the
          model&apos;s mind. There were features for concrete things —
          cities (San Francisco), people (Rosalind Franklin), elements
          (lithium), scientific fields (immunology) — and for abstract
          ones: bugs in code, discussions of gender bias in professions,
          conversations about keeping secrets. Features were{' '}
          <strong>multilingual and multimodal</strong>: the Golden Gate
          Bridge feature fired on the bridge&apos;s name, on descriptions
          of it in several languages, and on pictures of it, even though
          the SAE was trained only on text activations. Two features the
          paper highlights by name show the range. The{' '}
          <strong>Golden Gate Bridge</strong> feature (34M/31164353) fires
          on descriptions of or references to the bridge. The{' '}
          <strong>brain sciences</strong> feature (34M/9493533) fires on
          discussions of neuroscience and related academic research on
          brains or minds. And alongside the ordinary concepts, the SAE
          surfaced safety-relevant features: deception, sycophancy,
          power-seeking, bias, code backdoors, and dangerous content such
          as instructions related to biological weapons.
        </p>
        <h3>Clamping: features are levers, not labels</h3>
        <p>
          Finding a feature that fires when the model reads about the
          Golden Gate Bridge is suggestive. It does not prove the model
          <em>uses</em> that feature to decide what to say — it could be
          a bystander, a pattern the SAE noticed that plays no causal role
          in the model&apos;s behaviour. The test that separates a real
          lever from a mere correlation is{' '}
          <strong>clamping</strong>: reach into the model while it is
          running, set one feature&apos;s activation to an artificially
          high value, and watch what changes. If the feature is causal,
          the model&apos;s output should shift in exactly the direction the
          feature&apos;s meaning predicts. If it is a bystander, nothing
          much should happen.
        </p>
        <p>
          The Golden Gate Bridge feature passed the test dramatically.
          Clamping it to 10× its maximum naturally occurring activation
          value made Claude bring up the bridge unprompted, whatever the
          question was about — and when asked about itself, the model
          claimed to be the bridge. Anthropic released that steered model
          as a public demo, &ldquo;Golden Gate Claude&rdquo;, for about a
          day in May 2024: ask it anything, and the answer bent toward the
          bridge. The same pattern held elsewhere: clamping the transit
          infrastructure feature (1M/3) to 5× its maximum made the model
          mention a bridge when it otherwise would not, and clamping a
          code-error feature induced the model to hallucinate errors in
          code. The safety-relevant features behaved the same way — turning
          them up or down shifted the model&apos;s outputs in the
          predicted direction, including the deception and sycophancy
          features.
        </p>
        <p>
          This is the result that makes SAEs more than a labelling
          exercise. A feature that merely <em>correlates</em> with a
          concept would be interesting; a feature you can push and watch
          the model&apos;s behaviour move is a <em>causal handle</em> on
          the model. It means the model&apos;s own internal representation
          of &ldquo;Golden Gate Bridge&rdquo; is, to a first
          approximation, that direction in activation space — not just
          something that happens to track it. That is also what makes the
          safety features matter: if there is a direction for deception
          that causally influences outputs, then in principle you could
          monitor it, or suppress it, rather than waiting for the model to
          say something deceptive and catching it afterwards.
        </p>
        <p>
          A caution belongs here, because the result is easy to over-read.
          Clamping a feature to 10× its natural maximum is pushing the
          model far outside anything it experiences in normal use, and a
          model pushed that hard can behave strangely for reasons that
          have little to do with the feature&apos;s normal role — like
          judging what a steering wheel does by yanking it to full lock at
          speed. The authors are careful about this: their own paper says
          the feature suite is incomplete and that they lack rigorous
          methods for evaluating whether the features faithfully capture
          the model&apos;s computations. Clamping shows the features are
          causal levers; it does not show they are the <em>only</em>{' '}
          levers, or that the labels researchers attach to them are exactly
          right.
        </p>
        <h3>Circuits: features combine into mechanisms</h3>
        <p>
          Features are the vocabulary; <strong>circuits</strong> are the
          sentences. A circuit is a small sub-network — a few attention
          heads and MLP directions, wired together — that implements a
          recognisable algorithm. If features answer &ldquo;what does the
          model represent?&rdquo;, circuits answer &ldquo;what does the
          model <em>do</em> with those representations?&rdquo;.
        </p>
        <p>
          The classic example is the <strong>induction head</strong>.
          Suppose the text contains &ldquo;A followed by B&rdquo; — say,
          &ldquo;... the capital of France is Paris ...&rdquo; — and later
          the token A appears again. An induction head notices the repeat
          and boosts the probability of B: having seen &ldquo;France ...
          Paris&rdquo; once, then &ldquo;France&rdquo; again, it pushes
          the model toward predicting &ldquo;Paris&rdquo;. In the abstract
          pattern, [A][B] ... [A] → [B]: complete the pattern by copying
          what came after A last time. That is a small thing, but it is
          the seed of in-context learning — the ability, from Module 5, to
          pick up a pattern from the prompt itself rather than from the
          weights. Few-shot prompting works, in part, because induction
          heads let the model copy the format of the examples you just
          showed it.
        </p>
        <p>
          The mechanism is a two-head circuit, worked out by Elhage et al.
          in 2021 (&ldquo;A Mathematical Framework for Transformer
          Circuits&rdquo;) and studied in depth by Olsson et al. in 2022
          (&ldquo;In-context Learning and Induction Heads&rdquo;). The
          first head is a <strong>previous-token head</strong> in an
          earlier layer: at each position it attends to the token just
          before and copies some of that token&apos;s identity into the
          current position, writing it into the residual stream. The
          second head — the induction head itself, in a later layer —
          builds its keys from that written information. Remember the QK
          circuit from Module 3: a head&apos;s query is compared against
          every position&apos;s key, and a match means &ldquo;attend
          here&rdquo;. Here the query comes from the current token A, and
          the keys are built from the previous-token head&apos;s output, so
          a key matches exactly at positions whose <em>previous</em> token
          was A — that is, the earlier occurrence of A. The head attends
          there, and its OV circuit (output and value — <em>what</em> gets
          moved, from Module 3) copies the token after that earlier A,
          which is B, into the prediction. The first head writes a label;
          the second head searches by that label. Neither is enough without
          the other, which is why the circuit needs at least two layers.
        </p>
        <p>
          Two things make the induction head the field&apos;s favourite
          example. First, the evidence is unusually strong: for small
          attention-only models, ablating (removing) the induction heads
          causally degrades in-context learning, and the heads can be
          found by direct inspection of the weights. Second, the heads
          appear suddenly during training — a phase change, where
          in-context learning switches on at the same point the heads
          form — which ties a visible change in the weights to a visible
          change in behaviour. The honest limit, and the authors state it
          themselves, is scale: the causal evidence is for small models,
          and for large models with MLPs the link between induction heads
          and in-context learning is correlational. Induction heads are
          one well-characterised component of in-context learning, not the
          whole mechanism.
        </p>
        <h3>Why it matters: safety, debugging, control</h3>
        <p>
          The three ambitions from the opening now have concrete shapes.
          For <strong>safety</strong>, features give you something to watch
          that behaviour alone cannot. A model could pass every behavioural
          test while still having a deception feature that fires in
          situations your tests never created. Monitoring internal features
          is an attempt to catch the hidden goal before it surfaces as
          action — the difference between checking someone&apos;s answers
          and checking what they are thinking. The same logic applies to
          the features Anthropic found for power-seeking, manipulation,
          and secrecy: if those directions exist and are causal, you can
          in principle audit a model for them before deployment, rather
          than discovering them from a bad output.
        </p>
        <p>
          For <strong>debugging</strong>, features turn a vague complaint
          into a specific claim. &ldquo;It hallucinated&rdquo; becomes
          &ldquo;this feature fired when it should not have&rdquo; — and
          once you can say which feature fired, you can ask what activated
          it, which inputs trigger it, and whether it fires in other
          contexts too. That is a much more tractable debugging problem
          than staring at a wrong answer and guessing. The code-error
          feature is a small example: knowing the model has a direction
          that represents &ldquo;this code has a bug&rdquo;, and that
          clamping it makes the model invent errors, tells you something
          specific about how the model&apos;s sense of code correctness is
          wired up.
        </p>
        <p>
          For <strong>control and steering</strong>, features offer an
          alternative to retraining. Today, if you want a model to behave
          differently — less sycophantic, more cautious about a topic, in
          a particular style — your options are a prompt (fragile, and it
          consumes context) or fine-tuning (expensive, and it changes
          everything at once). Steering by clamping features is a third
          option: turn one dial, leave the rest alone. Golden Gate Claude
          is the toy demonstration, but the serious version is the same
          move applied to a sycophancy feature or a refusal feature. It is
          not a solved product — the clamping in the paper is crude, 10×
          is a sledgehammer, and nobody has shown clean, reliable steering
          across many features at once — but it is the first time the dial
          has existed at all.
        </p>
        <h3>Honest limits</h3>
        <p>
          The field is closer to early neuroscience than to reading source
          code, and the limits are worth stating plainly. First,{' '}
          <strong>scale</strong>: the cleanest results — full circuits,
          verified end to end — come from small models, often with one or
          two layers and no MLPs. The SAE results on Claude 3 Sonnet are
          real, but they are single features in one layer of a big model,
          not a wiring diagram. No full wiring diagram of a frontier model
          exists, and nobody can say how far away one is.
        </p>
        <p>
          Second, <strong>faithfulness</strong>: an SAE feature is an
          interpretation, and interpretations can be wrong. A feature that
          fires on neuroscience papers might really be &ldquo;academic
          discussion of brains&rdquo;, or it might be &ldquo;formal
          academic register&rdquo;, or something else that merely overlaps
          with neuroscience in the examples the researchers looked at. The
          label is a human guess about what a direction means, based on
          the inputs that activate it most strongly — and humans are good
          at seeing patterns, including patterns that are not there. The
          field calls these <strong>interpretability illusions</strong>:
          explanations that feel satisfying and are wrong, or that capture
          a correlation while missing the mechanism. Clamping helps, because
          it tests causality, but it tests one feature at a time, at
          unnatural strengths, and a feature can be causal without being
          what its label says it is.
        </p>
        <p>
          Third, <strong>completeness</strong>: even the 34-million-feature
          SAE does not cover everything the model represents. The paper
          says so directly — the feature suite is incomplete, many features
          never fire at all (about 65% of the 34M dictionary was dead), and
          the reconstruction still misses over a third of the activation
          variance. There may be important features the SAE never found,
          and features that only make sense in combination with others, or
          across layers, which a single-layer SAE cannot see. Cross-layer
          superposition — features that are smeared across layers, not just
          within one — remains largely unresolved.
        </p>
        <p>
          None of this makes the work useless; it makes it young. The
          honest summary is that interpretability has produced its first
          genuine, causal, human-readable results on production models,
          and that those results cover a small fraction of what the models
          do. The microscope works. The map is still mostly blank.
        </p>
        <FeatureExplorer />
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Interpretability:</strong> describing what happens inside a trained model in human-understandable terms, so &ldquo;why did it say that?&rdquo; has an answer.</li>
            <li><strong>Behavioral interpretability:</strong> probing a model from the outside — varying inputs and mapping where behaviour breaks — without opening it up.</li>
            <li><strong>Mechanistic interpretability:</strong> reverse-engineering the weights themselves to describe the computation as features and circuits.</li>
            <li><strong>Feature:</strong> a property of the input the model represents internally, e.g. &ldquo;this text is French&rdquo;; the basic unit of understanding, and a direction in activation space rather than a neuron.</li>
            <li><strong>Polysemanticity:</strong> one neuron firing for many unrelated features; the default in trained models, which is why neurons are the wrong unit of analysis.</li>
            <li><strong>Superposition:</strong> a model representing far more features than it has neurons, by storing features as overlapping, non-perpendicular directions in activation space; possible because features are sparse.</li>
            <li><strong>Sparse autoencoder (SAE):</strong> a second network trained to re-express a layer&apos;s activations as a small number of active features from a much wider dictionary, using a reconstruction loss plus a sparsity penalty.</li>
            <li><strong>Clamping:</strong> forcing one feature&apos;s activation to an artificially high (or low) value during a forward pass, to test whether the feature causally influences the model&apos;s output.</li>
            <li><strong>Circuit:</strong> a small sub-network of heads and MLP directions that implements a recognisable algorithm, e.g. the induction head.</li>
            <li><strong>Induction head:</strong> an attention head that completes [A][B] ... [A] → [B] by finding an earlier A and copying the B that followed it; built from a previous-token head plus K-composition, and a building block of in-context learning.</li>
            <li><strong>Previous-token head:</strong> an earlier-layer head that copies each token&apos;s predecessor identity into the current position, supplying the keys the induction head searches by.</li>
            <li><strong>K-composition:</strong> one head&apos;s output changing another head&apos;s keys — how the previous-token head and the induction head combine into one circuit.</li>
            <li><strong>Interpretability illusion:</strong> an explanation that feels satisfying but is wrong — e.g. a feature label that captures a correlation while missing the mechanism.</li>
            <li><strong>Steering:</strong> changing a model&apos;s behaviour by adjusting feature activations (e.g. clamping) instead of retraining it or changing the prompt.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
          <button type="button" className="secondary" onClick={() => goTo('evaluation')}>← 12. Evaluation</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('hardware')}>Next: 14. Hardware &amp; distributed computing →</button>
          </nav>
        </>
      )}
      {view === 'hardware' && (
        <>
<section className="module" id="hardware">
        <p className="kicker">Module 14</p>
        <h2>The machines that run the models: hardware and distributed computing</h2>
        <p>
          Everything so far has been about what a model <em>is</em> — weights,
          attention, loss functions. This module is about where it <em>lives</em>.
          A frontier model is not a file on a laptop; it is a distributed system
          spread across dozens or thousands of GPUs, and the shape of that system
          decides what can be trained at all. The surprising fact is that the
          binding constraint is usually not compute. It is memory — how many bytes
          the training state needs, and how fast those bytes can be moved between
          chips. This module is the arithmetic of that constraint.
        </p>

        <h3>The memory math first: 16 bytes per parameter</h3>
        <p>
          Training a model in mixed precision with Adam — the standard setup from
          Module 4 — needs about 16 bytes of memory for every parameter, before a
          single activation is stored:
        </p>
        <pre className="formula"><code>training state = P × 16 bytes = P × (2 + 2 + 12)</code></pre>
        <p>
          Here P is the number of parameters. The three terms inside the brackets
          are three different things that must all live in memory at once.
          <strong>2 bytes</strong> is the weight itself, stored in FP16 or BF16
          (2 bytes per parameter — Module 8). <strong>2 bytes</strong> is the
          gradient for that weight, also in FP16 or BF16: the gradient is the same
          shape as the weight, so it costs the same. And <strong>12 bytes</strong>{' '}
          is the optimizer state, Adam&apos;s bookkeeping from Module 4: a
          FP32 master copy of the weight (4 bytes), Adam&apos;s first moment m,
          the running average of gradients (4 bytes), and Adam&apos;s second moment
          v, the running average of squared gradients (4 bytes). 4 + 4 + 4 = 12.
          The optimizer state is three quarters of the total — which is why
          sharding it, in the ZeRO section below, buys so much.
        </p>
        <p>
          Illustrative example: a 70B-parameter model needs 70&times;10⁹ &times;
          16 bytes = 1.12&times;10¹² bytes &asymp; <strong>1.1 TB</strong> of
          training state. A 1T-parameter model needs 10¹² &times; 16 bytes =
          <strong>16 TB</strong>. No single GPU holds that — the largest single
          GPU in the next section holds 192 GB — so training a model this size is
          necessarily a distributed problem. Note what the formula leaves out:
          activations, the intermediate values the forward pass stores for the
          backward pass. Those scale with batch size and sequence length, not with
          P, and for long contexts they can rival the training state itself — the
          gradient checkpointing section below is the remedy.
        </p>
        <p>
          Inference is far cheaper, because the optimizer and the gradients are
          gone: inference needs the weights only. The same formula from Module 8,
          memory = parameters &times; bytes per parameter, gives the bill. For a
          1T-parameter model: FP16 (2 bytes) is <strong>2 TB</strong>, INT8
          (1 byte) is <strong>1 TB</strong>, INT4 (0.5 bytes) is{' '}
          <strong>500 GB</strong>. And on top of the weights, inference needs the
          KV cache (Module 5): the stored keys and values for every token of
          context, which grows with context length and with the number of
          concurrent requests, and which is why serving a model is a
          memory-bandwidth problem as much as a memory-capacity problem — the
          bandwidth section below.
        </p>

        <h3>What enterprise hardware actually looks like</h3>
        <p>
          The workhorse GPUs of the last three generations, per GPU (SXM form
          factor — the socketed server module, not the PCIe card):
        </p>
        <ul>
          <li><strong>H100 (Hopper, 2022):</strong> 80 GB HBM3, 3.35 TB/s memory bandwidth, NVLink 4 at 900 GB/s, ~700 W.</li>
          <li><strong>H200 (Hopper, 2023):</strong> 141 GB HBM3e, 4.8 TB/s memory bandwidth, NVLink at 900 GB/s, ~700 W. Same compute die as the H100; the upgrade is entirely in the memory subsystem.</li>
          <li><strong>B200 (Blackwell, 2024):</strong> 192 GB HBM3e, 8 TB/s memory bandwidth, NVLink 5 at 1.8 TB/s, ~1,000 W. Two Blackwell dies in one package, presented to software as a single GPU.</li>
        </ul>
        <p>
          Two numbers matter per GPU, and they are not the same thing.{' '}
          <strong>Capacity</strong> (80 / 141 / 192 GB) is how much fits:{' '}
          weights, optimizer state, activations, KV cache. <strong>Bandwidth</strong>{' '}
          (3.35 / 4.8 / 8 TB/s) is how fast the GPU can read what it holds. For
          training, capacity is usually the wall you hit first — the 16
          bytes-per-parameter bill. For inference, bandwidth is the wall: decoding
          one token reads every weight once (Module 5), so the time per token is
          roughly the weight size divided by the bandwidth, and no amount of extra
          compute makes it faster.
        </p>
        <p>
          Illustrative example: a 70B model in BF16 is 140 GB of weights. On one
          B200 at 8 TB/s, reading the weights once takes 140 / 8,000 &asymp;
          0.0175 seconds — about 17.5 ms per token, or a ceiling of roughly 57
          tokens per second for a single request, before any compute time is
          counted. On one H100 at 3.35 TB/s the same read takes 140 / 3,350
          &asymp; 42 ms, or about 24 tokens per second. That is why the H200 and
          B200 are memory upgrades first and compute upgrades second: for serving,
          bandwidth <em>is</em> speed. (Batching many requests together amortises
          the read — one pass over the weights serves many tokens at once — which
          is why real serving throughput is far higher than this single-request
          ceiling.)
        </p>
        <h4>HBM: why the memory is fast</h4>
        <p>
          <strong>HBM</strong> (high-bandwidth memory) is the reason these
          bandwidths are possible. Ordinary RAM sits in slots centimetres from the
          processor, connected by a narrow bus. HBM is a stack of DRAM dies placed
          millimetres from the GPU die, inside the same package, connected by
          thousands of short wires — the B200&apos;s memory bus is 8,192 bits
          wide, against 64 bits for a desktop DDR channel. A wide, short
          connection moves far more bytes per second than a narrow, long one, at
          the cost of capacity: you can only stack so many dies next to a chip,
          which is why a GPU holds ~200 GB while a server&apos;s ordinary RAM
          holds terabytes. HBM3e is the third generation of HBM3 — the{' '}
          &ldquo;e&rdquo; is &ldquo;extended&rdquo;, a faster revision — and it is
          the same idea at higher speed. The trade-off is the whole story of this
          module in miniature: enormous bandwidth, limited capacity, and
          everything else in the system exists to work around the capacity limit.
        </p>
        <h4>The GB200 NVL72: the rack as one GPU</h4>
        <p>
          The frontier unit of hardware is no longer a GPU, or even a server. It
          is the <strong>GB200 NVL72</strong>: a single liquid-cooled rack holding
          36 Grace CPUs and 72 Blackwell GPUs, wired together by NVLink into one
          domain that software treats as a single massive GPU. NVIDIA&apos;s spec
          sheet gives: <strong>13.4 TB of HBM3e</strong> in total, at{' '}
          <strong>576 TB/s</strong> of aggregate bandwidth, with{' '}
          <strong>130 TB/s</strong> of aggregate NVLink bandwidth between the
          GPUs, plus 17 TB of LPDDR5X CPU memory on the Grace side.
        </p>
        <p>
          Read the 13.4 TB figure carefully, because a naive multiplication gives
          a different answer. A standalone B200 holds 192 GB, and 72 &times; 192
          GB = 13,824 GB &asymp; 13.8 TB — but the GPUs in the NVL72 carry 186 GB
          each (372 GB per GB200 superchip, which pairs one Grace CPU with two
          GPUs), so 72 &times; 186 GB = 13,392 GB &asymp; <strong>13.4 TB</strong>.
          The rack figure is the one to use; the 192 GB figure belongs to the
          standalone B200. The same division applies to bandwidth: 576 TB/s
          aggregate is 72 &times; 8 TB/s, and 130 TB/s of NVLink is 72 &times;
          1.8 TB/s per GPU.
        </p>
        <p>
          Now the arithmetic that decides what the rack can and cannot do. A
          1T-parameter model needs 2 TB of FP16 weights for inference — comfortably
          inside 13.4 TB, with room for a large KV cache. So one rack can{' '}
          <em>serve</em> a 1T model. But training that same model needs 16 TB of
          training state (the formula at the top of this module), which is{' '}
          <em>more</em> than the rack&apos;s entire 13.4 TB of HBM — before
          activations, before any KV cache, before anything else. One rack can
          serve a 1T model but cannot train one. Training it needs more than one
          rack, or the sharding of the next sections, or both — and the sharding
          only helps if the GPUs can talk to each other fast enough, which is the
          interconnect section.
        </p>

        <h3>The three ways to split the work</h3>
        <p>
          There are three independent axes along which a training job can be split
          across GPUs, and in practice you use all three at once, because each one
          solves a different problem and each one fails in a different way.
        </p>
        <h4>1. Data parallelism: split the batch, replicate the model</h4>
        <p>
          Every GPU holds a complete copy of the model, and each one trains on a
          different slice of the batch. After the backward pass, the GPUs average
          their gradients — an <strong>all-reduce</strong>, the collective
          operation in the interconnect section — and every replica takes the same
          step, so the copies stay in lockstep. This is the simplest form of
          parallelism and the default starting point: it needs no changes to the
          model code, and it scales well, because the communication happens once
          per step, at the end. Its fatal flaw is that it does not solve the memory
          problem at all. Every GPU still holds the full 16 bytes per parameter,
          so a model whose training state is 1.1 TB cannot be data-parallelised
          onto any number of 80 GB GPUs — each one still needs the whole 1.1 TB.
          Data parallelism buys speed, not capacity.
        </p>
        <h4>2. Tensor parallelism: split the layers&apos; matrices</h4>
        <p>
          Instead of replicating the model, split individual layers across GPUs.
          A matrix multiplication Y = X·W can be split by columns (each GPU
          computes part of the output) or by rows (each GPU computes a partial sum
          that must be added together), and an attention layer can be split by
          heads. Each GPU holds a slice of every weight matrix, so tensor
          parallelism <em>does</em> solve the memory problem — a model too big
          for one GPU fits across several. The price is communication: the slices
          must be combined — all-reduce or all-gather — inside <em>every</em>{' '}
          layer, on <em>every</em> forward and backward pass, for every token.
          Tensor parallelism is by far the most communication-heavy of the three,
          which is why it lives inside a node or a rack, on NVLink, and almost
          never across the slower scale-out network. The rule of thumb: tensor
          parallel degree stays small (2, 4, 8) and stays within the fast
          interconnect.
        </p>
        <h4>3. Pipeline parallelism: split the layers, assembly-line style</h4>
        <p>
          Give each GPU a contiguous block of layers — GPU 0 holds layers 1–10,
          GPU 1 holds layers 11–20, and so on. Activations flow from one stage to
          the next, like a car on an assembly line. Each GPU only holds its own
          layers&apos; weights, so this also solves the memory problem, and the
          communication is cheap: each stage only talks to its two neighbours,
          passing activations forward and gradients backward, once per layer
          boundary rather than once per matrix. The price is the{' '}
          <strong>pipeline bubble</strong>: at the start of a step, the later
          stages have nothing to do while they wait for the first micro-batch to
          reach them, and at the end the early stages sit idle while the last
          micro-batch drains out. The fix is <strong>micro-batching</strong>:
          split each batch into many small micro-batches and feed them through
          back-to-back, so the pipeline stays full most of the time.
        </p>
        <pre className="formula"><code>bubble fraction ≈ (P − 1) / (M + P − 1)</code></pre>
        <p>
          Here P is the number of pipeline stages (GPUs in the pipeline) and M is
          the number of micro-batches per step. The numerator, P − 1, is the number
          of idle slots: the first micro-batch takes P − 1 steps to fill the
          pipeline, and the last takes P − 1 steps to drain it. The denominator,
          M + P − 1, is the total number of steps in the schedule. Illustrative
          example: with P = 4 stages and only M = 4 micro-batches, the bubble is
          3 / 7 &asymp; 43% of the step wasted. With M = 16 micro-batches it is
          3 / 19 &asymp; 16%. More micro-batches means a smaller bubble — at the
          cost of smaller micro-batches, which use the GPU less efficiently. The
          bubble never quite reaches zero.
        </p>
        <p>
          The standard recipe combines all three, in a specific order, because the
          communication costs dictate it: <strong>tensor parallel inside a node</strong>{' '}
          (where NVLink is fast), <strong>pipeline parallel across nodes</strong>{' '}
          (where only neighbour-to-neighbour traffic is needed), and{' '}
          <strong>data parallel over the rest</strong> (replicating the whole
          3D-parallel group, with one all-reduce per step). If the three degrees
          are t, p and d, the total GPU count is N = t &times; p &times; d — and
          choosing the split is choosing where the communication goes.
        </p>

        <h3>ZeRO and FSDP: sharding the training state</h3>
        <p>
          Data parallelism&apos;s flaw — every GPU holds a full copy of the 16
          bytes per parameter — is pure redundancy: N GPUs store the same numbers
          N times. <strong>ZeRO</strong> (Zero Redundancy Optimizer, from
          Microsoft&apos;s DeepSpeed) removes it by <strong>sharding</strong>:
          split each piece of state into N parts and give each GPU one part. It
          comes in three stages, each sharding one more category of state:
        </p>
        <pre className="formula"><code>ZeRO-1:  4P + 12P/N      (shard optimizer state)
ZeRO-2:  2P + 14P/N      (shard optimizer state + gradients)
ZeRO-3:  16P/N           (shard everything)</code></pre>
        <p>
          Read each formula as &ldquo;what is still replicated, plus what is
          sharded&rdquo;. P is the parameter count and N is the number of GPUs.
          <strong>ZeRO-1</strong> shards only the optimizer state — the 12 bytes
          per parameter of Adam bookkeeping. The weights (2P) and gradients (2P)
          are still copied on every GPU, giving 4P, and the optimizer state costs
          12P/N. <strong>ZeRO-2</strong> also shards the gradients, so only the
          weights (2P) are replicated, and the gradients plus optimizer state cost
          (2 + 12)P/N = 14P/N. <strong>ZeRO-3</strong> shards the weights too, so
          nothing is replicated and the whole 16P is divided by N: 16P/N per GPU.
          Each stage costs more communication than the last — ZeRO-3 must gather
          each layer&apos;s weights from all GPUs before using them, then discard
          them — roughly 1.5&times; the communication of plain data parallelism,
          against a memory saving that grows with N. <strong>FSDP</strong>{' '}
          (fully sharded data parallel) is PyTorch&apos;s native implementation of
          the ZeRO-3 idea: same sharding, same gather-on-demand, built into the
          framework.
        </p>
        <p>
          Illustrative example, a 7B model on 64 GPUs (16P = 112 GB total state).
          Plain data parallelism needs 112 GB per GPU — it fits on nothing. ZeRO-1:
          4 &times; 7 + 12 &times; 7 / 64 = 28 + 1.3 = 29.3 GB. ZeRO-2: 2 &times;
          7 + 14 &times; 7 / 64 = 14 + 1.5 = 15.5 GB. ZeRO-3: 16 &times; 7 / 64 =
          1.75 GB. The same model, the same 64 GPUs, and the per-GPU memory falls
          from 112 GB to under 2 GB — at the cost of gathering weights over the
          network on every layer, every step. That is the trade this whole module
          keeps coming back to: memory saved is communication spent.
        </p>
        <h4>Gradient checkpointing: trade compute for memory</h4>
        <p>
          The 16-bytes-per-parameter accounting counts the model state, but not
          the activations — and activations scale with batch size and sequence
          length, so on long contexts they can dwarf the state. Backpropagation
          needs the activations because the chain rule (Module 4) computes each
          weight&apos;s gradient from the activation that flowed through it. The
          usual implementation stores every intermediate activation from the
          forward pass until the backward pass consumes it.{' '}
          <strong>Gradient checkpointing</strong> (also called activation
          checkpointing) refuses to: it stores only the input to each block of
          layers — the checkpoints — and recomputes the activations inside a
          block during the backward pass, from its checkpoint, just before they
          are needed. The memory for activations falls from scaling with the
          number of layers to roughly the square root of it, for the price of one
          extra forward pass.
        </p>
        <p>
          The cost is easy to bound. A training step is one forward pass plus a
          backward pass that costs about twice the forward pass — 3 units of
          compute in total, which is where Module 4&apos;s 6 FLOPs per parameter
          per token comes from (2 forward, 4 backward). Recomputing everything
          adds 1 more unit, so the step costs 4 / 3 &asymp; 1.33&times; as much —
          about 30% slower, in line with the original paper&apos;s measurement
          (Chen et al., 2016: a 1,000-layer network went from 48 GB to 7 GB at
          about 30% more running time). That is a good trade for a reason worth
          stating plainly: memory is a hard limit and compute is a soft one.
          Exceeding memory means the run does not start at all; exceeding a
          compute budget means it takes longer. Anything that converts the first
          kind of problem into the second is worth a great deal.
        </p>

        <h3>The interconnect: NVLink vs InfiniBand, and the all-reduce</h3>
        <p>
          There are two networks in a training cluster, and confusing them is the
          most common mistake in reasoning about scale. <strong>Scale-up</strong>{' '}
          is the network <em>inside</em> a node or a rack: NVLink, NVIDIA&apos;s
          GPU-to-GPU link. <strong>Scale-out</strong> is the network{' '}
          <em>between</em> nodes and racks: InfiniBand or Ethernet, over optical
          cables and switches. The numbers, per GPU:
        </p>
        <ul>
          <li><strong>NVLink 5 (inside an NVL72 rack):</strong> 1.8 TB/s per GPU, 130 TB/s aggregate across the rack.</li>
          <li><strong>InfiniBand XDR, ConnectX-8 (between racks, Blackwell era):</strong> 800 Gb/s per GPU — that is 100 GB/s, eighteen times slower than NVLink. The Hopper-era NDR generation was 400 Gb/s per GPU.</li>
          <li><strong>Ethernet:</strong> the alternative scale-out fabric; cheaper and more familiar, historically higher latency and weaker congestion control than InfiniBand, and improving quickly. NVIDIA sells both.</li>
        </ul>
        <p>
          Note the units: NVLink is quoted in terabytes per second, InfiniBand in
          gigabits per second. 800 Gb/s is 100 GB/s, because there are 8 bits in
          a byte — an 18&times; gap that is easy to miss if you compare the
          numbers without converting. That gap is why the parallelism recipe puts
          tensor parallelism inside the rack and data parallelism across it: the
          communication that happens every layer must ride the fast network, and
          only the once-per-step gradient sync can afford the slow one.
        </p>
        <p>
          The operation that syncs the gradients is the{' '}
          <strong>all-reduce</strong>: every GPU contributes its gradient, and
          every GPU ends up with the sum (or average) of all of them. The standard
          implementation is the <strong>ring all-reduce</strong>: arrange the N
          GPUs in a ring, split the gradient into N chunks, and pass the chunks
          around the ring, each GPU adding its contribution as the chunks go past
          — a reduce-scatter followed by an all-gather. Each GPU sends and
          receives about 2&times; the gradient size in total:
        </p>
        <pre className="formula"><code>bytes moved per GPU ≈ 2 · (N − 1) / N · S</code></pre>
        <p>
          Here S is the size of the gradient in bytes and N is the number of GPUs
          in the ring. The factor 2(N − 1)/N is worth reading: each GPU must
          receive the other N − 1 GPUs&apos; contributions (the reduce-scatter
          half) and then receive the finished chunks it did not reduce itself (the
          all-gather half). As N grows, (N − 1)/N tends to 1, so the traffic tends
          to 2S — independent of N. Adding GPUs does not make the per-GPU
          communication grow, which is why the ring is bandwidth-optimal; its
          weakness is latency, the 2(N − 1) sequential steps, which matters for
          small messages. In practice the libraries (NCCL) overlap this
          communication with the backward pass — gradients are sent in buckets as
          soon as each layer&apos;s backward finishes, rather than all at the end
          — so much of the sync time is hidden behind compute. What cannot be
          hidden is the part that remains after the last layer: every step waits
          on it.
        </p>
        <p>
          Illustrative example: a 70B model&apos;s gradients in FP16 are 140 GB.
          The all-reduce moves about 2 &times; 140 = 280 GB per GPU. Across
          InfiniBand at 100 GB/s per GPU, that is 280 / 100 = 2.8 seconds per step
          of pure communication, before any compute. Inside a rack on NVLink at
          1.8 TB/s, it is 280 / 1,800 &asymp; 0.16 seconds. Same gradients, same
          ring, eighteen times apart — which is the whole reason the fast network
          exists, and why communication, not compute, is often the bottleneck at
          scale. A GPU waiting for gradients is a GPU doing nothing, and at
          frontier scale the bill for idle GPUs is measured in millions.
        </p>

        <h3>Worked end-to-end: Muse Spark Open 816B</h3>
        <p>
          Muse Spark Open, released by Meta in October 2026, is a good worked
          example because it is a real, downloadable model at the edge of what one
          rack can hold — and because it makes the difference between total and
          active parameters concrete (the same distinction Module 8 drew for
          Qwen4). It is a mixture-of-experts model with <strong>816B total
          parameters and 42B active per token</strong> (256 routed experts per
          layer, 8 chosen per token, 62 layers), a 1M-token context window, and
          checkpoints in BF16 and NVFP4.
        </p>
        <p>
          <strong>Holding it for inference.</strong> The BF16 checkpoint is about
          1.65 TB of weights — check it against the formula: 816&times;10⁹
          parameters &times; 2 bytes = 1.63&times;10¹² bytes &asymp; 1.65 TB,
          allowing for the exact parameter count and the small perception encoder.
          On B200s at 192 GB each, the weights alone need 1,650 / 192 &asymp; 8.6,
          so <strong>9 B200s</strong> just to hold the weights, before any KV
          cache or working memory. Meta&apos;s own figures put the full BF16
          serving footprint at about 2 TB of VRAM, and its serving recipe is 8
          &times; B300 — fewer, larger GPUs. The NVFP4 checkpoint, at about
          537 GB, fits on a single 4-GPU Blackwell node. And the KV cache is not
          small at this scale: Hugging Face&apos;s launch guide puts it at about
          250 KB per token in BF16, or roughly 266 GB for a single full
          million-token session — a second model&apos;s worth of memory, on top of
          the weights.
        </p>
        <p>
          <strong>Training it.</strong> The training state is 16 bytes per
          parameter &times; 816B &asymp; <strong>13 TB</strong>. Without sharding,
          every GPU would need all 13 TB — impossible. With ZeRO-3 across one
          NVL72 rack of 72 GPUs, each GPU holds 13,056 / 72 &asymp;{' '}
          <strong>181 GB</strong> of persistent state — against 186 GB of HBM per
          GPU in the rack. It fits, but only just, and that 181 GB is before
          activations, before the transiently gathered weights, and before any KV
          cache: in practice, training a model this size needs more than one rack,
          or gradient checkpointing, or both. And note the active-parameter trap:
          only 42B parameters are active per token, so the compute per token looks
          like a 42B model — but the memory is the memory of the full 816B,
          because every expert must sit in memory whether it fires or not. MoE
          saves compute, not memory.
        </p>
        <p>
          The pattern generalises. Serving a model is a question of weights plus
          KV cache divided by per-GPU memory. Training a model is a question of
          16 bytes per parameter divided by the GPUs you can shard across — and
          then whether the network between those GPUs is fast enough to keep up.
        </p>

        <h3>Power and cooling are real constraints</h3>
        <p>
          A GB200 NVL72 rack draws about <strong>120 kW</strong> — NVIDIA&apos;s
          design nominal; some OEM configurations of the same rack are rated at
          132 kW. That is roughly ten ordinary server racks of power in one
          cabinet, and almost all of it becomes heat. Air cooling tops out at
          roughly 30–40 kW per rack, so the NVL72 is liquid-cooled by design:
          cold plates on the GPUs, CPUs and NVLink switches, fed by a rack
          manifold and a facility water loop. There is no air-cooled NVL72. The
          point for this module is not the plumbing; it is that power and cooling
          are a third wall alongside memory and interconnect. A cluster is limited
          by whichever of the three runs out first — and at frontier scale, the
          answer to &ldquo;why not just add more racks&rdquo; is often the
          building, not the budget.
        </p>
        <p>
          The key mental model: a model&apos;s size decides how much memory it
          needs, the hardware decides how that memory is divided up, the
          parallelism strategy decides how the work is split, and the interconnect
          decides whether the split can keep up. Change any one of the four and
          the other three have to move.
        </p>
        <ClusterSizeCalculator />
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Training state (16 bytes/parameter):</strong> 2 bytes weights (FP16/BF16) + 2 bytes gradients + 12 bytes optimizer state (4 FP32 master copy + 4 Adam first moment + 4 Adam second moment).</li>
            <li><strong>HBM (high-bandwidth memory):</strong> stacked DRAM dies inside the GPU package, connected by a very wide, short bus; huge bandwidth, limited capacity.</li>
            <li><strong>Memory capacity vs bandwidth:</strong> capacity is how much fits; bandwidth is how fast it can be read. Training usually hits capacity first, inference hits bandwidth first.</li>
            <li><strong>H100 / H200 / B200:</strong> 80 GB HBM3 at 3.35 TB/s; 141 GB HBM3e at 4.8 TB/s; 192 GB HBM3e at 8 TB/s, NVLink 5 at 1.8 TB/s.</li>
            <li><strong>GB200 NVL72:</strong> one liquid-cooled rack, 36 Grace CPUs and 72 Blackwell GPUs in a single NVLink domain: 13.4 TB HBM3e, 576 TB/s aggregate bandwidth, 130 TB/s aggregate NVLink.</li>
            <li><strong>Data parallelism:</strong> split the batch, replicate the model on every GPU; sync gradients with an all-reduce once per step. Buys speed, not capacity.</li>
            <li><strong>Tensor parallelism:</strong> split individual layers&apos; matrices across GPUs; solves memory, but needs communication inside every layer — keep it on NVLink.</li>
            <li><strong>Pipeline parallelism:</strong> split the layers across GPUs, assembly-line style; cheap neighbour-to-neighbour communication, but a pipeline bubble at the start and end of each step.</li>
            <li><strong>Micro-batch:</strong> a small slice of the batch fed through the pipeline to keep it full; more micro-batches shrink the bubble.</li>
            <li><strong>Pipeline bubble:</strong> idle time while the pipeline fills and drains; fraction &asymp; (P − 1)/(M + P − 1) for P stages and M micro-batches.</li>
            <li><strong>3D parallelism:</strong> tensor parallel inside a node, pipeline parallel across nodes, data parallel over the rest; total GPUs N = t &times; p &times; d.</li>
            <li><strong>ZeRO:</strong> Zero Redundancy Optimizer; shards the training state across GPUs instead of replicating it. ZeRO-1: 4P + 12P/N; ZeRO-2: 2P + 14P/N; ZeRO-3: 16P/N.</li>
            <li><strong>FSDP:</strong> fully sharded data parallel; PyTorch&apos;s native implementation of the ZeRO-3 idea.</li>
            <li><strong>Gradient checkpointing:</strong> store only block inputs and recompute activations during the backward pass; activation memory falls to ~√n, at ~30% more compute.</li>
            <li><strong>Scale-up vs scale-out:</strong> NVLink inside a node/rack vs InfiniBand/Ethernet between racks; 1.8 TB/s per GPU vs 800 Gb/s (100 GB/s) per GPU.</li>
            <li><strong>All-reduce:</strong> every GPU contributes data and every GPU ends with the sum; the ring version moves &asymp; 2·(N − 1)/N · S bytes per GPU.</li>
            <li><strong>Ring all-reduce:</strong> a reduce-scatter followed by an all-gather around a ring of GPUs; bandwidth-optimal, latency-bound for small messages.</li>
            <li><strong>NCCL:</strong> NVIDIA&apos;s collective-communication library; overlaps gradient sync with the backward pass in buckets.</li>
            <li><strong>MoE memory trap:</strong> only the active experts cost compute per token, but all experts must sit in memory — MoE saves compute, not memory.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
          <button type="button" className="secondary" onClick={() => goTo('interpretability')}>← 13. Interpretability</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('training-data')}>Next: 15. Training data →</button>
          </nav>
        </>
      )}
      {view === 'training-data' && (
        <>
<section className="module" id="training-data">
        <p className="kicker">Module 15</p>
        <h2>Where the data comes from</h2>
        <p>
          Modules 1–4 treated training data as a given: trillions of tokens
          of text, fed to the model, loss computed, weights updated. But
          where does that text come from, what is actually in it, and why
          does it matter so much? The short version: the data is the model.
          The architecture is the same transformer from Module 3 in almost
          every frontier model; the training loop is the same gradient
          descent from Module 4. What makes one model know medicine and
          another write fluent code, what makes one polite and another
          toxic, what makes one hallucinate confidently and another say
          &ldquo;I don&apos;t know&rdquo; — most of that is the data, not
          the architecture. This module is about the data itself: where it
          comes from, the pipeline that turns the raw web into something
          trainable, and why the field has moved from &ldquo;crawl
          everything&rdquo; to careful curation.
        </p>
        <h3>1. What pretraining data actually is</h3>
        <p>
          Pretraining data is a large collection of documents, tokenised
          into the sequence the model learns to predict. The sources fall
          into a few buckets. <strong>Web text</strong> is the biggest by
          far: crawls of the public internet, above all{' '}
          <strong>Common Crawl</strong>, a non-profit that has crawled the
          web since 2007 and publishes its snapshots freely — a single
          recent crawl contains a few billion pages and hundreds of
          terabytes of raw HTML. Then <strong>books</strong> (public-domain
          collections like Project Gutenberg, plus larger book corpora),{' '}
          <strong>code</strong> (public repositories, above all GitHub),{' '}
          <strong>papers</strong> (arXiv, PubMed Central),{' '}
          <strong>reference text</strong> (Wikipedia and similar), and{' '}
          <strong>curated or licensed sources</strong> — datasets assembled
          deliberately, and text licensed from publishers and other
          rights-holders.
        </p>
        <p>
          A concrete example of a public mix is <strong>The Pile</strong>,
          an 825 GiB corpus assembled by EleutherAI in 2020 from 22 sources
          — a filtered Common Crawl slice, books, arXiv, PubMed Central,
          GitHub, Stack Exchange, Wikipedia, legal text, and more. Its
          published weights are a good picture of what a deliberate mix
          looks like: roughly 18% filtered web text, 14% biomedical papers,
          12% books, 10% web text selected for quality, 9% arXiv, 8% code,
          and the rest spread across the smaller sources. The point of the
          list is not the exact percentages — every lab&apos;s mix is
          different and mostly secret — it is that a training set is a{' '}
          <em>designed</em> object, not a bucket of whatever was lying
          around. Each source is there because someone decided the model
          should learn what that kind of text teaches.
        </p>
        <p>
          The newer public datasets are web-first rather than mix-first.{' '}
          <strong>FineWeb</strong> (Hugging Face, 2024) is 15 trillion
          tokens of cleaned and deduplicated English web text drawn from 96
          Common Crawl snapshots, and its educational subset,{' '}
          <strong>FineWeb-Edu</strong> (1.3 trillion tokens), is the same
          web text filtered again for educational value. The direction of
          travel is visible in the names: the field started with
          hand-assembled mixes like the Pile and is converging on enormous,
          carefully cleaned web corpora, with quality filtering doing the
          work that hand-picking sources used to do.
        </p>
        <p>
          How much of all this is high-quality? Only a small fraction.
          Raw web text straight out of a crawl is mostly unusable: pages
          full of navigation menus, cookie banners, and advertisements;
          machine-generated SEO spam; duplicated content copied across
          thousands of sites; text in the wrong language; truncated or
          garbled pages; pornography, hate, and scams. The useful signal —
          coherent, grammatical, factually roughly-correct human writing —
          is a minority of the raw bytes. Everything in the next section
          exists because of that ratio: the pipeline&apos;s job is to find
          the minority and throw away the rest, at a scale of trillions of
          tokens.
        </p>
        <h3>2. The pipeline: from raw crawl to training set</h3>
        <p>
          Building a pretraining dataset is a pipeline with five stages,
          each of which removes or reshapes a large fraction of what came
          before. The numbers below are illustrative of the shape, not
          exact: filtering typically discards the large majority of raw
          crawl bytes, and dedup removes a large share of what is left.
        </p>
        <h4>Sourcing</h4>
        <p>
          Decide what to collect: which Common Crawl snapshots, which book
          and code collections, which licensed feeds. Sourcing is also
          where the legal and ethical decisions live (see section 6), and
          where the first quality choice is made — a snapshot of the web in
          2013 is a different corpus from a snapshot in 2024, and a crawl
          that respects robots.txt exclusions is a different corpus from
          one that does not.
        </p>
        <h4>Extraction and cleaning</h4>
        <p>
          Raw crawl data is HTML, not text. The first step is extraction:
          pull the main article text out of each page and discard the
          boilerplate — navigation bars, sidebars, footers, ads, cookie
          notices — using HTML parsers and text-extraction libraries
          (trafilatura is the one FineWeb uses). Then <strong>language
          identification</strong>: run a language classifier over each
          document and keep only the target language(s), since a page that
          is mostly machine-translated or in the wrong language teaches the
          model bad habits in both languages. Then heuristic cleaning:
          drop documents that are too short, that are mostly numbers or
          punctuation, that repeat the same line dozens of times, or whose
          words are implausibly long — all cheap signals that the text is
          not human writing.
        </p>
        <h4>Deduplication</h4>
        <p>
          Dedup is the stage people underestimate, because duplicates feel
          harmless. They are not, for three distinct reasons. First,{' '}
          <strong>memorisation</strong>: a model trained on the same
          passage many times memorises it, and can then reproduce it
          verbatim — including personal data, copyrighted text, and
          passwords that happened to be in the data. Second,{' '}
          <strong>wasted compute</strong>: every repeated token costs the
          same FLOPs as a fresh one (Module 4&apos;s 6·N·D), so duplicates
          are literally money spent learning nothing new. Third,{' '}
          <strong>evaluation contamination</strong>: if a benchmark question
          or its answer appears in the training data, the benchmark stops
          measuring generalisation and starts measuring recall — the model
          scores highly because it has seen the test, not because it can do
          the task. Dedup therefore runs both <em>within</em> the training
          set and <em>against</em> the evaluation sets.
        </p>
        <p>
          There are two kinds. <strong>Exact dedup</strong> removes
          byte-identical documents, usually by hashing each document and
          keeping one copy per hash — cheap and exact. <strong>Near-dedup
          </strong> catches documents that are almost the same: the same
          article with a different headline, the same boilerplate with a
          few words changed, the same text reposted across sites. The
          standard tool is <strong>MinHash</strong>, which estimates the
          similarity of two documents without comparing them word by word.
        </p>
        <pre className="formula"><code>J(A, B) = |A ∩ B| / |A ∪ B|</code></pre>
        <p>
          This is the <strong>Jaccard similarity</strong>. A and B are the
          sets of <strong>shingles</strong> of two documents — a shingle is
          a short run of consecutive words, typically 5 words long, so a
          document becomes the set of all its 5-word windows. |A ∩ B| is
          the number of shingles the two documents share; |A ∪ B| is the
          number of distinct shingles across both. J(A, B) is 1 when the
          documents have identical shingle sets and 0 when they share
          nothing. MinHash is a trick for estimating this number cheaply: it
          hashes every shingle and keeps only the smallest few hash values
          per document, and the fraction of those minima that agree between
          two documents approximates their Jaccard similarity — so you can
          find near-duplicates among billions of documents without ever
          comparing two documents in full. Documents above a similarity
          threshold (commonly around 0.8) are treated as duplicates and all
          but one copy is dropped.
        </p>
        <p>
          Illustrative example: two documents each have 100 distinct
          5-word shingles, and they share 85 of them. Then |A ∩ B| = 85 and
          |A ∪ B| = 100 + 100 − 85 = 115, so J = 85 / 115 ≈ 0.74 — below a
          0.8 threshold, so both survive. If they shared 95 shingles,
          |A ∪ B| = 105 and J ≈ 0.90, and one copy would be dropped. The
          threshold is a judgement call, not a law of nature: set it too
          low and you delete legitimately similar but distinct documents
          (two news reports of the same event); set it too high and the
          near-duplicates survive and get memorised.
        </p>
        <DedupExplorer />
        <h4>Filtering</h4>
        <p>
          After dedup, the remaining text is scored and filtered. The
          classic approach, from GPT-3, is a <strong>quality
          classifier</strong>: train a small model to distinguish text from
          a known-good reference corpus (GPT-3 used WebText, text linked
          from highly-upvoted Reddit posts) from raw web text, then keep
          only documents the classifier scores as resembling the good
          reference. Modern versions score documents for educational value
          instead — that is what FineWeb-Edu is — or for other target
          qualities. Alongside quality filtering runs safety filtering:
          blocklists and classifiers remove pornographic and hateful
          content, and <strong>PII removal</strong> strips or masks
          emails, phone numbers, and other personal identifiers. Both
          filters are blunt instruments with real costs: aggressive toxicity
          filtering also removes legitimate text <em>about</em> toxic
          subjects (medical, legal, and historical text), and PII removal
          is never complete — it reduces the risk of the model regurgitating
          someone&apos;s phone number, it does not eliminate it.
        </p>
        <h4>Mixing</h4>
        <p>
          The surviving sources are combined into one training set
          according to a <strong>mix</strong>: a set of weights, one per
          source, that sum to 1. If the total training run is D tokens and
          source i has weight wᵢ, the model sees wᵢ · D tokens from that
          source:
        </p>
        <pre className="formula"><code>Dᵢ = wᵢ · D,    with Σᵢ wᵢ = 1</code></pre>
        <p>
          D is the total number of training tokens, wᵢ is the fraction of
          the mix assigned to source i, and Dᵢ is how many tokens from that
          source the model actually trains on. Σᵢ wᵢ = 1 just says the
          weights are fractions of a whole: raise one source&apos;s weight
          and some other source&apos;s weight must fall. Illustrative
          example: a 1-trillion-token run with a mix of 50% general web,
          25% code, 15% books, and 10% math and papers gives 500B web
          tokens, 250B code tokens, 150B book tokens, and 100B math and
          paper tokens. The mix is where capability trade-offs are made
          concrete: more code in the mix makes a model that writes code
          better and, surprisingly, reasons better too — code is unusually
          structured text, and training on it seems to teach precise
          step-by-step thinking that transfers. More math and papers makes
          a model stronger at quantitative reasoning and weaker at casual
          conversation. There is no universally right mix; it depends on
          what the model is for, and labs tune it empirically, training
          small models on candidate mixes and measuring which one scores
          best.
        </p>
        <h3>3. Quality vs quantity: the Chinchilla lesson, applied to data</h3>
        <p>
          Module 4 covered Chinchilla as a compute story: about 20 tokens
          per parameter is the compute-optimal split, and an undertrained
          big model wastes FLOPs. The same finding has a data-side moral
          that matters more in practice. Chinchilla&apos;s 70B model was
          trained on 1.4 trillion tokens and beat the 280B Gopher trained
          on 300B — the smaller model won because it had seen far more, and
          better-chosen, data. Since then the field has pushed the lesson
          further: better data can beat more data. A smaller, carefully
          filtered dataset often produces a better model than a larger,
          noisier one, because every low-quality token is not just useless
          — it actively teaches the model bad habits, and the model has to
          spend capacity unlearning them.
        </p>
        <p>
          That is the shift from &ldquo;crawl everything&rdquo; to
          curation. The early scaling era treated data as an inexhaustible
          resource to be vacuumed up; the current era treats it as a
          scarce, crafted input. Two concrete symptoms of the shift. First,{' '}
          <strong>repeated epochs on high-quality data</strong>: when good
          data runs out, labs train for multiple passes over the best
          subsets rather than diluting the mix with worse text. Evidence
          from data-constrained scaling studies suggests that up to about
          four epochs over the same data gives nearly as much benefit as
          fresh data, with returns falling off sharply after that — so
          &ldquo;just repeat the good stuff&rdquo; works, but only a few
          times.
          Second, <strong>quality classifiers as a first-class
          component</strong>: the filtering model is now as much a part of
          the system as the language model, and the best public datasets
          are defined by their filtering recipes, not just their size.
          FineWeb-Edu outperforming plain FineWeb on knowledge benchmarks,
          at a tenth of the size, is the cleanest demonstration: the
          filtering did more work than the extra nine-tenths of tokens
          would have.
        </p>
        <h3>4. Synthetic data: manufacturing training text</h3>
        <p>
          If good human data is scarce and filtering is expensive, the
          obvious next step is to generate the data with a model. That is{' '}
          <strong>synthetic data</strong>: training text produced by a
          model rather than written by humans. It comes in three main
          flavours. <strong>Distillation-style data</strong> is output from
          a large teacher model used to train a smaller student — the
          teacher&apos;s answers, explanations, and worked examples become
          the student&apos;s training set (the mechanism is Module
          8&apos;s distillation, applied to data rather than to logits).{' '}
          <strong>Self-generated reasoning traces</strong> are a model&apos;s
          own chain-of-thought solutions to problems, kept when the final
          answer is right and discarded when it is wrong — the STaR
          method — so the model learns from its own correct reasoning.{' '}
          <strong>Textbook-style synthetic text</strong> is model-written
          exposition designed to teach a topic cleanly: Microsoft&apos;s phi
          models were famously trained heavily on synthetic
          &ldquo;textbook&rdquo; text, on the argument that a well-written
          explanation teaches more per token than a random web page.
        </p>
        <p>
          The attraction is real. Synthetic data is unlimited, it is clean
          by construction (no boilerplate, no PII, no toxicity unless the
          generator puts it there), and it can be targeted: need more
          long-division examples, or more code in an obscure language, or
          more dialogue in a particular style? Generate it. For narrow
          capabilities — maths, code, structured reasoning — it is now a
          standard ingredient, and in some cases the main ingredient.
        </p>
        <p>
          The risks are equally real. The first is <strong>model
          collapse</strong>: if each generation of models is trained on the
          previous generation&apos;s output, errors and quirks compound.
          The teacher&apos;s blind spots become the student&apos;s training
          data, the student inherits them more strongly, and after several
          generations the distribution narrows — rare words, unusual
          phrasings, and minority viewpoints wash out, because the model
          generates what is typical and then learns that typical output as
          if it were the whole world. The second risk is{' '}
          <strong>diversity loss</strong> even within one generation:
          model-generated text is, by construction, text the model already
          finds probable, so training on it mostly reinforces what the model
          already believes rather than teaching it anything new. The third
          is <strong>error amplification</strong>: a teacher that is right
          95% of the time produces a dataset that is 5% confidently wrong,
          and the student learns those wrong answers as ground truth — with
          no human in the loop to notice. The working consensus is
          therefore mixed, not either/or: synthetic data is excellent for
          targeted skills where correctness can be checked automatically
          (a maths answer is right or wrong; code runs or it does not), and
          dangerous as a wholesale replacement for human text, where
          correctness cannot be checked and the narrowing goes unnoticed.
        </p>
        <h3>5. Why data matters as much as architecture</h3>
        <p>
          Take the same transformer, the same size, the same training
          loop, and train it on two different datasets, and you get two
          different models. Not slightly different — different in what
          they know, how they write, what they get wrong, and what they
          refuse. The data determines the model&apos;s <strong>knowledge
          </strong> (facts come from text, and a model cannot know what it
          never read — Module 4&apos;s point that SFT cannot teach unseen
          facts applies to pretraining too, in reverse: pretraining is
          the <em>only</em> place knowledge comes from), its{' '}
          <strong>style</strong> (a model trained mostly on books writes
          like a book; one trained mostly on forums writes like a forum),
          and its <strong>failure modes</strong> (stereotypes, misconceptions,
          and confident errors in the data become stereotypes,
          misconceptions, and confident errors in the model).
        </p>
        <p>
          This is why data curation is where many real capability
          differences come from, and why it is the least visible part of
          the work. Architectures are published in papers and code is open
          source; datasets are proprietary, and the filtering recipes are
          trade secrets. Two labs can run nearly identical training setups
          and get models of noticeably different quality, and the difference
          will usually be the data: what they collected, what they threw
          away, what mix they chose, and how carefully they filtered. When
          a model surprises you — by knowing an obscure fact, by writing in
          a distinctive voice, by failing at something that seems easy —
          the first question worth asking is not &ldquo;what is the
          architecture?&rdquo; but &ldquo;what was it trained on?&rdquo;
        </p>
        <h3>6. The contested side: consent, copyright, and provenance</h3>
        <p>
          None of the above answers the question of whether the data
          <em>should</em> have been collected. Almost all pretraining data
          was written by people who did not consent to its use for training,
          and much of it is under copyright. That is now contested on
          several fronts at once: lawsuits by authors and publishers
          against AI labs; publishers and platforms blocking crawlers and
          demanding licences; technical opt-outs such as robots.txt and
          machine-readable do-not-train signals; and a growing expectation
          that models disclose what they were trained on —{' '}
          <strong>data provenance</strong>, the record of where each piece
          of training data came from and under what terms. There is no
          settled answer yet: fair-use arguments, licensing markets, and
          regulation are all in play, and the legal position differs by
          jurisdiction and is still being litigated. This module takes no
          position on the outcome. The point for an engineer is simpler:
          provenance is becoming part of the pipeline, not an afterthought
          — a dataset you cannot account for is increasingly a dataset you
          cannot ship, and the question &ldquo;where did this text come
          from?&rdquo; is now a technical requirement as well as a legal
          one.
        </p>
        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Common Crawl:</strong> a non-profit web archive crawling the web since 2007 and publishing snapshots freely; the largest single source of pretraining text.</li>
            <li><strong>The Pile:</strong> an 825 GiB, 22-source public corpus (EleutherAI, 2020) — filtered web text, books, papers, code, and more — an early example of a deliberately designed mix.</li>
            <li><strong>FineWeb:</strong> a 15-trillion-token cleaned, deduplicated English web dataset from 96 Common Crawl snapshots (Hugging Face, 2024); FineWeb-Edu is its 1.3T-token educational subset.</li>
            <li><strong>Extraction / cleaning:</strong> pulling main article text out of raw HTML, removing boilerplate, identifying language, and dropping malformed documents.</li>
            <li><strong>Language identification:</strong> classifying each document&apos;s language and keeping only the target language(s).</li>
            <li><strong>Deduplication (dedup):</strong> removing repeated documents so the model does not memorise them, waste compute on them, or see test data in training.</li>
            <li><strong>Exact dedup:</strong> removing byte-identical documents, usually by hashing.</li>
            <li><strong>Near-dedup:</strong> removing documents that are almost identical, using similarity estimation rather than exact matching.</li>
            <li><strong>Shingle:</strong> a short run of consecutive words (typically 5); a document is represented as the set of its shingles for similarity comparison.</li>
            <li><strong>Jaccard similarity:</strong> J(A, B) = |A ∩ B| / |A ∪ B|; the fraction of shingles two documents share; 1 means identical, 0 means nothing in common.</li>
            <li><strong>MinHash:</strong> a technique for estimating Jaccard similarity cheaply by comparing only the smallest hash values of each document&apos;s shingles.</li>
            <li><strong>Evaluation contamination:</strong> benchmark questions or answers appearing in training data, so the benchmark measures recall instead of generalisation.</li>
            <li><strong>Quality classifier:</strong> a model trained to distinguish good reference text from raw web text, used to score and filter documents.</li>
            <li><strong>PII removal:</strong> stripping or masking personal identifiers (emails, phone numbers) from training text; reduces but does not eliminate regurgitation risk.</li>
            <li><strong>Mix (data mix):</strong> the weights wᵢ, summing to 1, deciding what fraction of training tokens comes from each source; Dᵢ = wᵢ · D.</li>
            <li><strong>Epoch:</strong> one full pass over the training data; repeated epochs on high-quality data help up to a point (roughly four), then returns diminish.</li>
            <li><strong>Synthetic data:</strong> training text generated by a model rather than written by humans — distillation outputs, self-generated reasoning traces, or textbook-style exposition.</li>
            <li><strong>STaR:</strong> a method that keeps a model&apos;s own correct reasoning traces as training data and discards the wrong ones, so the model learns from its own successes.</li>
            <li><strong>Model collapse:</strong> the narrowing and degradation that results when models are trained on previous models&apos; output over successive generations — errors compound and diversity washes out.</li>
            <li><strong>Data provenance:</strong> the record of where each piece of training data came from and under what terms; increasingly required for a dataset to be shippable.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
            <button type="button" className="secondary" onClick={() => goTo('hardware')}>← 14. Hardware & distributed computing</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('moe-architectures')}>Next: 16. MoE & architectures beyond the dense transformer →</button>
          </nav>
        </>
      )}
{view === 'moe-architectures' && (
        <>
<section className="module" id="moe-architectures">
        <p className="kicker">Module 16</p>
        <h2>Beyond the dense transformer: MoE and other architectures</h2>
        <p>
          Every module so far has used the same architecture: the dense
          transformer from Module 3. Dense means every parameter is active
          for every token. That is the transformer&apos;s strength and its
          tax. To make a model more capable you add parameters, and every
          parameter you add is paid for on every token, forever. Capability
          scales with cost per token, and there is no way around it inside
          the dense design. This module is about the architectures that
          attack that bargain from three different directions: use only
          some of the parameters per token (mixture of experts), get rid of
          the n&times;n attention matrix (linear attention), or replace
          attention with a running memory (state-space models). Each one
          replaces a specific part of the Module 3 block, and each one
          trades something away to get its saving.
        </p>
        <pre className="formula"><code>cost per token ∝ active parameters, not total parameters</code></pre>
        <p>
          Read this as the sentence the whole module is about. In a dense
          model the two are the same number: active parameters{' '}
          <em>are</em> total parameters, because every weight participates
          in every forward pass. The architectures below break that
          identity. A mixture-of-experts model can have far more total
          parameters than active ones; a linear-attention model can have
          the same parameter count as a transformer but pay far less per
          token on long sequences, because its cost per token does not grow
          with context length. The &ldquo;how big is it&rdquo; question from
          Module 8 — total vs active vs on disk — stops being a curiosity
          and becomes the central design question: what you pay for is
          what is active, and what you store is everything else.
        </p>

        <h3>The dense transformer&apos;s cost problem</h3>
        <p>
          Recall the Module 3 block: multi-head self-attention, then a
          feed-forward network (FFN), each wrapped in a residual connection
          and layer normalisation, stacked dozens of times. Two costs in
          that block scale badly. First, the FFN holds roughly two thirds
          of the model&apos;s parameters, and every one of them is used for
          every token — the FFN is a per-token transformation, so there is
          no sharing, no skipping, no &ldquo;only the relevant part runs&rdquo;.
          Doubling the FFN doubles the arithmetic per token. Second,
          attention is O(n&sup2;) in sequence length n: every token compared
          against every token, so doubling the context quadruples the
          attention work (Module 3 worked the numbers: n = 100,000 tokens
          is 10&sup1;&#8304; scores, per head, per layer). The first cost is
          what mixture of experts attacks; the second is what linear
          attention and state-space models attack. Nothing below changes
          the outer shape from Module 3 — a stack of blocks turning a
          sequence of vectors into a sequence of vectors. What changes is
          what happens inside a block.
        </p>

        <h3>Mixture of experts: replace the FFN</h3>
        <p>
          A <strong>mixture of experts</strong> (MoE) keeps the attention
          half of the block exactly as Module 3 describes it, and replaces
          the single FFN with many smaller FFNs — the{' '}
          <em>experts</em> — plus a small <strong>router</strong> that
          decides, per token, which experts should process it. An expert is
          an ordinary FFN of the Module 3 kind (two linear layers with a
          non-linearity between); the new idea is only that there are many
          of them and most of them stay idle for any given token. The
          router is a learned linear layer: it takes the token&apos;s
          vector x and produces one score per expert, then a softmax turns
          those scores into weights. Only the top-k experts — the k with
          the highest scores — actually run, and the layer&apos;s output is
          their weighted sum:
        </p>
        <pre className="formula"><code>y = Σ_&#123;i ∈ top-k&#125; G(x)_i · E_i(x),   G(x) = Softmax(TopK(x · W_g))</code></pre>
        <p>
          Each symbol has a distinct job. <code>x</code> is the
          token&apos;s vector as it enters the layer. <code>W_g</code> is
          the router&apos;s weight matrix — the only new learned parameters
          in the layer, and tiny compared with the experts: it maps x to
          one score per expert, so it is d&times;N for a d-dimensional
          token vector and N experts. <code>TopK</code> keeps the k largest
          scores and discards the rest (in effect setting the others to
          −∞, so they get zero weight). <code>Softmax</code> then turns
          those k kept scores into weights <code>G(x)_i</code> that sum to
          1 — the same softmax as Module 3, used here to split a token
          between experts rather than to split attention between positions.
          <code>E_i(x)</code> is expert i&apos;s output on the token, and
          the sum mixes the chosen experts&apos; outputs in proportion to
          their weights. The non-chosen experts contribute exactly nothing:
          their weights are never loaded, their arithmetic never runs.
          Note what the router is <em>not</em>: it does not look at the
          token&apos;s meaning in any hand-designed sense, and experts are
          not assigned topics by design. Which experts specialise in what
          emerges from training, the same way attention heads specialise in
          Module 3 — and, as with heads, the specialisation is often messy
          rather than cleanly topical.
        </p>
        <p>
          Illustrative example, with real models. Mixtral 8x7B has 8
          experts per layer and routes each token to the top 2: about 47B
          parameters in total, but only about 13B active per token — roughly
          28% of the model does the work for any one token. Qwen4-35B-A3B
          (Module 8) is more extreme: 256 routed experts, top 8, plus one
          shared expert, so each token is processed by 9 experts out of
          257 — about 3.5% of the expert capacity — and the active count
          is ~3.8B out of ~35B in the main network, about 11%. The
          pattern is the same in both: total parameters set the
          model&apos;s capacity — how much it can know — while active
          parameters set its cost per token. A dense 35B model would pay
          for all 35B on every token; the MoE model pays for ~3.8B. That
          is the whole point: capacity without the per-token bill.
        </p>
        <p>
          <strong>Shared experts</strong> are the exception to
          &ldquo;most experts stay idle&rdquo;. A shared expert processes
          every token, always, alongside the routed ones — Qwen4 has one
          per MoE layer. The idea is that some knowledge is common to
          nearly all tokens — basic grammar, common facts, the shape of
          the language — and routing that knowledge through a lottery of
          specialists is wasteful. The shared expert holds the common
          knowledge; the routed experts hold the specialised knowledge.
          The routed experts can then be narrower and more specialised,
          because they never have to cover the basics. The cost is small
          and fixed: one extra FFN per layer, always on.
        </p>
        <p>
          The router has a failure mode that has to be engineered away:
          <strong>collapse</strong>. Left alone, the router tends to
          funnel most tokens to a few favourite experts and starve the
          rest. The mechanism is a rich-get-richer loop: an expert that
          gets more tokens gets more gradient, gets better faster, and so
          earns even more tokens — while an expert that is never chosen
          gets no gradient at all and can never improve enough to be
          chosen. The result is a model that paid for N experts and uses
          two of them. The standard fix is an <strong>auxiliary load
          balancing loss</strong>, a small extra term added to the training
          loss whose only job is to fine the router when the workload goes
          lopsided. The canonical form, from the Switch Transformer, is:
        </p>
        <pre className="formula"><code>L_aux = α · N · Σ_&#123;i=1&#125;^&#123;N&#125; f_i · P_i</code></pre>
        <p>
          Read it as a product of two views of the same routing, per
          expert i. <code>N</code> is the number of experts. <code>f_i</code> is
          the <em>hard</em> fraction: the fraction of tokens in the batch
          actually dispatched to expert i — a count, not differentiable,
          because it depends on the argmax choice. <code>P_i</code> is the{' '}
          <em>soft</em> fraction: the average of the router&apos;s softmax
          probability for expert i across the batch — differentiable, because
          it is computed before any choice is made. The product f_i · P_i
          is large when expert i both receives many tokens <em>and</em> is
          assigned high probability, and the sum over experts is minimised
          when both distributions are uniform: f_i = P_i = 1/N for every
          expert. <code>α</code> (alpha) is a small coefficient — 0.01 in
          the Switch Transformer — that sets how hard the balance is
          enforced: large enough to prevent collapse, small enough not to
          overwhelm the language-modelling loss that is the model&apos;s
          real job. The <code>N</code> out front keeps the loss at a
          comparable scale whatever the expert count.
        </p>
        <p>
          Illustrative example: N = 8 experts, a batch of 800 tokens.
          Perfectly balanced, each expert gets 100 tokens and average
          probability 1/8, so f_i · P_i = 1/64 per expert, the sum over 8
          experts is 8/64 = 1/8, and L_aux = α · 8 · (1/8) = α = 0.01.
          Fully collapsed — all 800 tokens to expert 1, probability 1 on
          expert 1 — the sum is 1 · 1 = 1, and L_aux = α · 8 · 1 = 0.08:
          eight times larger. That factor of N is the point: the loss is
          at its minimum (α) exactly at uniform routing, and grows toward
          α·N as routing concentrates. A second, mechanical fix is often
          used alongside the loss: each expert gets a fixed{' '}
          <strong>capacity</strong> — a maximum number of tokens it will
          accept per batch — and tokens beyond that are dropped, passed
          through unchanged. The capacity forces the router to spread
          tokens even when the loss alone would not, at the cost of
          occasionally skipping work on a token.
        </p>
        <p>
          At serving time, MoE buys a different kind of parallelism:{' '}
          <strong>expert parallelism</strong>. Because experts are
          independent FFNs, different experts can live on different GPUs:
          the router decides where each token goes, the tokens are sent
          across the interconnect to the GPU holding their expert, and the
          results come back. That is how a 35B-parameter model can run
          without fitting on one device — the experts are sharded, and only
          the active ones are touched per token. The cost is communication:
          every MoE layer now involves sending tokens between devices and
          waiting for the slowest expert to finish, so a lopsided routing
          does not just waste capacity, it stalls the whole batch behind
          the overloaded expert. Load balancing is therefore a serving
          problem as well as a training problem.
        </p>
        <p>
          When MoE wins, and what it costs: it wins when you want huge
          capacity at a fixed per-token cost — the biggest open models are
          MoE for exactly this reason. It costs memory (all experts must
          be stored, even the idle ones — the disk and RAM bill is the
          total, not the active count), routing complexity (the router,
          the balancing loss, the capacity limits, the cross-device
          dispatch), and harder training (collapse, and the fact that each
          expert sees only a slice of the tokens, so each expert is trained
          on less data than a dense FFN would be). A small model gains
          little from MoE: with few experts and few tokens per expert, the
          routing overhead eats the saving. MoE is a large-model technique.
        </p>
        <MoeRouterDemo />

        <h3>Linear attention: delete the n&times;n matrix</h3>
        <p>
          MoE attacks the FFN&apos;s cost. The other cost in the Module 3
          block is attention itself: the QKᵀ matrix has n&sup2; entries,
          and the work grows with the square of the sequence length.
          Linear attention attacks that term directly, by changing what
          similarity means. The trick is the <strong>kernel trick</strong>:
          softmax attention computes similarity as exp(q · k), which
          cannot be split apart — the exponential of a dot product is not
          a product of separate functions of q and k, so every q has to be
          compared with every k. Replace exp(q · k) with a similarity
          that <em>does</em> split apart — φ(q)ᵀ · φ(k), where φ is a
          feature map applied separately to q and to k — and the whole
          computation rearranges. The sum over past tokens can then be
          computed once and reused, instead of recomputed for every query:
        </p>
        <pre className="formula"><code>output_i = (φ(q_i)ᵀ · S) / (φ(q_i)ᵀ · z),   S = Σ_j φ(k_j) · v_jᵀ,   z = Σ_j φ(k_j)</code></pre>
        <p>
          Read the formula from the state outward. <code>φ</code> (phi) is
          the feature map: a fixed function applied to each query and key
          separately, turning a d-dimensional vector into a (usually
          larger) feature vector. One common choice is φ(x) = elu(x) + 1,
          which keeps every component positive — positivity matters,
          because the feature values play the role of weights, and a
          negative weight would break the weighted-average interpretation.
          <code>S</code> is the <strong>running state</strong>: a matrix
          built by adding, for each past token j, the outer product
          φ(k_j) · v_jᵀ — the token&apos;s key features paired with its
          value. <code>z</code> is the normaliser: the sum of the key
          features, playing the role softmax&apos;s denominator played in
          Module 3, so the weights still sum to 1. The output for token i
          is then a single matrix-vector product: φ(q_i)ᵀ · S, divided by
          φ(q_i)ᵀ · z. The key point is that S and z do not depend on i:
          they are computed once, and then <em>every</em> query reuses
          them. As each new token arrives, the state is updated by adding
          one term — S ← S + φ(k_new) · v_newᵀ — and never grows. The cost
          per token is constant, and the total cost is O(n), linear in
          sequence length, instead of O(n&sup2;).
        </p>
        <p>
          Illustrative example: take d = 64 per head, so φ maps to a
          64-dimensional feature vector and S is a 64&times;64 matrix —
          4,096 numbers, fixed, whatever the context length. For n =
          100,000 tokens, softmax attention computes 10&sup1;&#8304;
          scores per head per layer (Module 3&apos;s number); linear
          attention maintains those 4,096 numbers and does one
          matrix-vector product per token. The price is exactness. The
          state S is a <em>summary</em> of the past, compressed into a
          fixed-size matrix: it can represent the gist of what came before,
          but it cannot reproduce one specific distant token on demand.
          Softmax attention can — token 100,000 attends directly to token
          7 and reads its value verbatim, which is why the dense
          transformer is so good at exact recall (a name, a number, a
          passkey buried in a long document). Linear attention smears that
          information into the state, and the precise detail is hard to get
          back out. What you gain is linear cost in context; what you lose
          is the sharpest form of recall. That trade is the reason linear
          attention is rarely used alone.
        </p>

        <h3>State-space models: a memory that updates instead of looking back</h3>
        <p>
          A <strong>state-space model</strong> (SSM) makes the same
          trade from the other direction: instead of starting from
          attention and approximating it, start from recurrence and make
          it fast. The model keeps a hidden state h — a fixed-size vector
          — and updates it once per token:
        </p>
        <pre className="formula"><code>h_t = A · h_&#123;t-1&#125; + B · x_t,   y_t = C · h_t</code></pre>
        <p>
          Each symbol is a matrix or vector with one job. <code>x_t</code> is
          the input at step t — the token&apos;s vector. <code>h_t</code> is
          the hidden state after processing it: the model&apos;s memory of
          everything so far, in a fixed number of numbers. <code>A</code> is
          the state-transition matrix: it decides what the old memory
          carries forward — multiply h_&#123;t-1&#125; by A and you keep some
          directions, decay others, forget the rest. <code>B</code> maps
          the new input into the state: what this token adds to the memory.
          <code>C</code> reads the output back out: y_t, the layer&apos;s
          output for this token, is a projection of the current state. A, B
          and C are learned. This is the shape of a classical recurrent
          network (Module 0 territory — the RNNs the transformer replaced),
          and the obvious objection is the one that killed RNNs: a
          recurrence is sequential, one step after another, so training
          cannot be parallelised the way attention can. The modern SSM
          answers that objection mathematically: because the recurrence is
          linear, it can be unrolled into a convolution over the whole
          sequence, and a convolution <em>can</em> be computed in parallel
          during training. Sequential at inference, parallel at training —
          which is the combination you want, since training is where the
          compute goes. A further refinement in modern SSMs is selectivity:
          B and C are made to depend on the input token, so the layer can
          choose, per token, what to let into the memory and what to read
          out of it — a gate on the memory, rather than a fixed filter.
        </p>
        <p>
          Why this handles very long contexts cheaply is immediate from
          the formula: the state h_t is a fixed size — a few hundred
          numbers per layer, whatever n is — and processing each new token
          is one matrix-vector product, a constant amount of work. There is
          no n&sup2; term and no KV cache growing with context (compare
          Module 5). The cost is the same one linear attention pays, for
          the same reason: a fixed-size state is a summary. It holds the
          gist, not a verbatim transcript, so exact recall of a distant
          detail is the weak point. A pure SSM is cheap and forgetful; a
          pure transformer is expensive and precise. The practical answer,
          in 2026, is to mix them.
        </p>
        <p>
          The concrete example is Qwen4, from Module 8. Its 40 layers
          repeat a four-layer pattern ten times: three{' '}
          <strong>Gated DeltaNet</strong> layers — recurrent-style layers
          that update a fixed-size memory as they read each token, with a
          gate deciding what to keep and what to overwrite — then one{' '}
          <strong>sparse-attention</strong> layer that can look back at
          individual distant tokens, attending to a selected subset of the
          past rather than all of it. The division of labour is the point:
          three cheap summary layers carry the gist forward at constant
          cost per token, and the fourth layer does the precise retrieval
          when it is needed — which is what buys the 1M-token context
          without paying full quadratic attention over the whole window.
          Note the two hedges carried over from Module 8: the name
          &ldquo;DeltaNet&rdquo; suggests an update driven by the difference
          between prediction and observation, but the source material only
          states that the layer updates a fixed-size memory, so treat that
          reading of the name as an interpretation, not a verified
          mechanism; and the 1M-token figure is the model&apos;s stated
          context window, not a claim that every token in it is recalled
          equally well.
        </p>

        <h3>Hybrids and the pattern</h3>
        <p>
          No single architecture has won outright. The dense transformer is
          still the best at exact recall and the most studied; MoE is the
          best at buying capacity per token; linear attention and SSMs are
          the best at long contexts per unit of compute. What the 2026
          flagships do — Qwen4 is the worked example in this module — is
          mix them: MoE for capacity, SSM-style layers for cheap long
          context, sparse attention for precise retrieval, all in one
          stack. The pattern to recognise is that each idea replaces one
          Module 3 part and keeps the rest: MoE replaces the FFN, linear
          attention replaces the attention scores, SSMs replace the
          attention sub-layer with a recurrence. The block shape survives;
          the expensive step inside it gets swapped for a cheaper one.
        </p>
        <p>
          The trade-off space has three axes, and every architecture is a
          point in it. <strong>Per-token cost:</strong> how much work each
          token costs — MoE and SSMs cut it, dense attention does not.
          <strong>Recall:</strong> how precisely the model can retrieve a
          specific distant fact — dense attention is best, fixed-state
          models are worst, hybrids sit in between by design.
          <strong>Training stability:</strong> how hard the thing is to
          train — dense transformers are the best-understood, MoE adds
          routing collapse and expert imbalance, SSMs add the subtleties of
          long recurrences. When you read about a new architecture, ask
          which Module 3 part it replaces, which axis it improves, and
          which axis it pays on. If the answer is not stated, the
          architecture is probably paying on the axis nobody is measuring.
        </p>

        <h3>Which one, when?</h3>
        <ul>
          <li><strong>Huge capacity at fixed per-token cost:</strong> mixture of experts — pay for active parameters, store the rest.</li>
          <li><strong>Very long contexts on a budget:</strong> linear attention or state-space layers — constant cost per token, fixed-size state.</li>
          <li><strong>Exact recall of distant details:</strong> keep dense (or sparse) attention — a summary state cannot reproduce a verbatim token.</li>
          <li><strong>A real 2026 flagship:</strong> a hybrid — MoE for capacity, SSM layers for cheap context, sparse attention for retrieval, as in Qwen4&apos;s 3 + 1 pattern.</li>
          <li><strong>A small model or a first model:</strong> the dense transformer — MoE and hybrid routing only pay off at scale.</li>
        </ul>

        <div className="key-terms">
          <h3>Key terms</h3>
          <ul>
            <li><strong>Dense transformer:</strong> every parameter is active for every token; capability scales with cost per token.</li>
            <li><strong>Active vs total parameters:</strong> what one token uses vs what is stored; MoE separates the two.</li>
            <li><strong>Mixture of experts (MoE):</strong> many small FFNs (experts) per layer, with a router picking a few per token.</li>
            <li><strong>Router:</strong> a small learned linear layer, W_g, that scores experts per token; G(x) = Softmax(TopK(x · W_g)).</li>
            <li><strong>Top-k routing:</strong> only the k highest-scoring experts run for a token; the rest contribute nothing.</li>
            <li><strong>Shared expert:</strong> an expert that processes every token, holding common knowledge; routed experts hold specialised knowledge.</li>
            <li><strong>Router collapse:</strong> the router funnelling most tokens to a few experts, starving the rest of gradient — a rich-get-richer loop.</li>
            <li><strong>Load balancing loss:</strong> L_aux = α · N · Σ f_i · P_i; an auxiliary term that fines lopsided routing; minimum α at uniform routing.</li>
            <li><strong>f_i / P_i:</strong> the hard fraction of tokens dispatched to expert i vs the soft average router probability for it.</li>
            <li><strong>Expert capacity:</strong> a per-expert token limit per batch; overflow tokens are dropped or passed through unchanged.</li>
            <li><strong>Expert parallelism:</strong> placing different experts on different GPUs; tokens are dispatched across the interconnect.</li>
            <li><strong>Linear attention:</strong> replace exp(q · k) with a decomposable φ(q)ᵀ · φ(k), so attention becomes a running state S — O(n) instead of O(n²).</li>
            <li><strong>Feature map (φ):</strong> the function applied separately to q and k in linear attention, e.g. φ(x) = elu(x) + 1.</li>
            <li><strong>Running state (S):</strong> S = Σ_j φ(k_j) · v_jᵀ; a fixed-size summary of the past, updated by one term per token.</li>
            <li><strong>State-space model (SSM):</strong> a recurrence h_t = A · h_&#123;t-1&#125; + B · x_t with output y_t = C · h_t; fixed-size memory, constant cost per token.</li>
            <li><strong>Selectivity:</strong> making the SSM&apos;s B and C depend on the input token, so the layer chooses what enters and leaves memory.</li>
            <li><strong>Gated DeltaNet:</strong> Qwen4&apos;s recurrent-style layer: updates a fixed-size memory per token, with a gate deciding what to keep.</li>
            <li><strong>Sparse attention:</strong> attending to a selected subset of distant tokens, for exact retrieval without the full n² cost.</li>
            <li><strong>Hybrid architecture:</strong> mixing layer types in one model — e.g. Qwen4&apos;s repeating pattern of three Gated DeltaNet layers and one sparse-attention layer.</li>
            <li><strong>Recall vs cost trade-off:</strong> fixed-size states are cheap but summarise; dense attention is expensive but retrieves verbatim.</li>
          </ul>
        </div>
      </section>
          <nav className="page-nav" aria-label="Module navigation">
            <button type="button" className="secondary" onClick={() => goTo('training-data')}>← 15. Training data</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
            <button type="button" className="secondary" onClick={() => goTo('quiz')}>Quiz</button>
            <button type="button" onClick={() => goTo('quiz')}>Next: Quiz →</button>
          </nav>
        </>
      )}
      {view === 'quiz' && (
        <>
          <section className="module" id="quiz">
            <p className="kicker">Check your understanding</p>
            <h2>Quiz</h2>
            <Quiz />
          </section>
          <nav className="page-nav" aria-label="Quiz navigation">
            <button type="button" className="secondary" onClick={() => goTo('moe-architectures')}>← 16. MoE & architectures beyond the dense transformer</button>
            <button type="button" className="secondary" onClick={() => goTo('home')}>All modules</button>
          </nav>
        </>
      )}

      <footer>
        Built as a static React app — no backend, no API keys, no tracking.
        The probability values in the demos are illustrative teaching examples,
        not outputs from a real model. Source: this repository.
      </footer>
    </div>
  )
}
