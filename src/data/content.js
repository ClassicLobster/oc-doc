// Static demo data. No network calls, no API keys.
// Cosine values below are illustrative, rounded to three decimals, and
// labelled as such in the UI — they are teaching examples, not measured
// embeddings from a real model.

// Next-token explorer: each prompt maps to a small candidate distribution
// over plausible next tokens with illustrative probabilities.
export const NEXT_TOKEN_EXAMPLES = {
  'The capital of France is': [
    { token: ' Paris', p: 0.82 },
    { token: ' Lyon', p: 0.06 },
    { token: ' Marseille', p: 0.04 },
    { token: ' the', p: 0.03 },
    { token: ' France', p: 0.02 },
    { token: ' a', p: 0.03 },
  ],
  'The cat sat on the': [
    { token: ' mat', p: 0.47 },
    { token: ' floor', p: 0.18 },
    { token: ' couch', p: 0.12 },
    { token: ' roof', p: 0.08 },
    { token: ' table', p: 0.07 },
    { token: ' windowsill', p: 0.08 },
  ],
  'To make bread you need flour, water, and': [
    { token: ' yeast', p: 0.52 },
    { token: ' salt', p: 0.21 },
    { token: ' sugar', p: 0.09 },
    { token: ' butter', p: 0.07 },
    { token: ' eggs', p: 0.06 },
    { token: ' milk', p: 0.05 },
  ],
  'def fibonacci(n):': [
    { token: '\n    if', p: 0.38 },
    { token: '\n    return', p: 0.27 },
    { token: ' #', p: 0.12 },
    { token: '\n    a', p: 0.09 },
    { token: ':', p: 0.08 },
    { token: '\n    for', p: 0.06 },
  ],
}

// Embedding neighbours: illustrative cosine similarities.
export const EMBEDDING_NEIGHBOURS = {
  king: [
    { word: 'prince', cosine: 0.935 },
    { word: 'queen', cosine: 0.871 },
    { word: 'monarch', cosine: 0.842 },
    { word: 'crown', cosine: 0.791 },
    { word: 'throne', cosine: 0.764 },
    { word: 'royal', cosine: 0.733 },
    { word: 'emperor', cosine: 0.718 },
    { word: 'palace', cosine: 0.641 },
  ],
  dog: [
    { word: 'puppy', cosine: 0.912 },
    { word: 'cat', cosine: 0.854 },
    { word: 'pet', cosine: 0.831 },
    { word: 'bark', cosine: 0.779 },
    { word: 'leash', cosine: 0.702 },
    { word: 'kennel', cosine: 0.688 },
    { word: 'wolf', cosine: 0.674 },
    { word: 'bone', cosine: 0.612 },
  ],
  Paris: [
    { word: 'France', cosine: 0.901 },
    { word: 'London', cosine: 0.873 },
    { word: 'Eiffel', cosine: 0.846 },
    { word: 'city', cosine: 0.802 },
    { word: 'capital', cosine: 0.781 },
    { word: 'Berlin', cosine: 0.765 },
    { word: 'museum', cosine: 0.698 },
    { word: 'river', cosine: 0.587 },
  ],
  run: [
    { word: 'jog', cosine: 0.924 },
    { word: 'sprint', cosine: 0.893 },
    { word: 'walk', cosine: 0.851 },
    { word: 'race', cosine: 0.819 },
    { word: 'running', cosine: 0.807 },
    { word: 'marathon', cosine: 0.763 },
    { word: 'dash', cosine: 0.741 },
    { word: 'chase', cosine: 0.692 },
  ],
}

// Attention explorer: for each sentence, the weight the final token's
// query places on each earlier token. Illustrative values, they sum to 1.
export const ATTENTION_EXAMPLES = {
  'The animal did not cross the street because it was too tired': {
    query: 'it',
    weights: [
      { token: 'The', w: 0.02 },
      { token: 'animal', w: 0.41 },
      { token: 'did', w: 0.01 },
      { token: 'not', w: 0.02 },
      { token: 'cross', w: 0.03 },
      { token: 'the', w: 0.01 },
      { token: 'street', w: 0.04 },
      { token: 'because', w: 0.02 },
      { token: 'it', w: 0.44 },
    ],
  },
  'The trophy does not fit in the suitcase because it is too big': {
    query: 'it',
    weights: [
      { token: 'The', w: 0.01 },
      { token: 'trophy', w: 0.47 },
      { token: 'does', w: 0.01 },
      { token: 'not', w: 0.01 },
      { token: 'fit', w: 0.02 },
      { token: 'in', w: 0.01 },
      { token: 'the', w: 0.01 },
      { token: 'suitcase', w: 0.06 },
      { token: 'because', w: 0.02 },
      { token: 'it', w: 0.38 },
    ],
  },
  'I put the book on the table and it fell off': {
    query: 'it',
    weights: [
      { token: 'I', w: 0.02 },
      { token: 'put', w: 0.02 },
      { token: 'the', w: 0.01 },
      { token: 'book', w: 0.38 },
      { token: 'on', w: 0.01 },
      { token: 'the', w: 0.01 },
      { token: 'table', w: 0.12 },
      { token: 'and', w: 0.01 },
      { token: 'it', w: 0.42 },
    ],
  },
}

// Fixed logits for the temperature demo.
export const TEMPERATURE_LOGITS = [
  { token: 'Paris', logit: 3.2 },
  { token: 'Lyon', logit: 1.1 },
  { token: 'Marseille', logit: 0.6 },
  { token: 'the', logit: 0.2 },
  { token: 'a', logit: -0.4 },
]

export const QUIZ_QUESTIONS = [
  {
    q: 'What does an LLM actually do when it generates text?',
    options: [
      'It looks up the correct answer in a database of facts.',
      'It repeatedly predicts the next token, given the tokens so far.',
      'It runs a web search for each word it writes.',
      'It copies the most similar sentence from its training data.',
    ],
    answer: 1,
    explain:
      'Generation is repeated next-token prediction: sample one token from P(next token | previous tokens), append it, and repeat. There is no fact database and no search at inference time.',
  },
  {
    q: 'Why do models split text into tokens instead of characters or whole words?',
    options: [
      'Tokens are a compromise: common words stay whole, rare words split into pieces, so vocabularies stay manageable.',
      'Characters would make the model too accurate.',
      'Whole words are impossible for a computer to store.',
      'Tokens are required by law for AI models.',
    ],
    answer: 0,
    explain:
      'Subword tokenization (e.g. BPE) keeps frequent words as one token and splits rare ones, balancing sequence length against vocabulary size — typically ~100k tokens.',
  },
  {
    q: 'In scaled dot-product attention, Attention(Q, K, V) = softmax(QK\u1d40 / \u221ad\u2096)V, what is the \u221ad\u2096 for?',
    options: [
      'It makes the model run faster by shrinking the matrices.',
      'It keeps dot products from growing so large that the softmax saturates and gradients vanish.',
      'It counts how many attention heads the model has.',
      'It is the learning rate.',
    ],
    answer: 1,
    explain:
      'Dot products grow with dimension d\u2096, pushing softmax into flat regions where gradients are near zero. Dividing by \u221ad\u2096 keeps the inputs in a range where softmax stays sensitive.',
  },
  {
    q: 'What does temperature do at inference time?',
    options: [
      'It changes how much training data the model used.',
      'It controls how flat or peaked the sampling distribution is: low temperature sharpens it, high temperature flattens it.',
      'It sets the size of the context window.',
      'It decides which language the model answers in.',
    ],
    answer: 1,
    explain:
      'Temperature divides the logits before softmax. T < 1 makes the top token dominate (more deterministic); T > 1 spreads probability out (more random, more surprising — and more error-prone).',
  },
  {
    q: 'What is the main job of retrieval-augmented generation (RAG)?',
    options: [
      'To make the model bigger by adding more parameters.',
      'To ground the model in retrieved documents so it can cite sources and use facts it was not trained on.',
      'To remove the need for a prompt entirely.',
      'To train the model on user data in real time.',
    ],
    answer: 1,
    explain:
      'RAG retrieves relevant documents and puts them in the prompt. The model still generates from its weights, but now conditioned on real, checkable context — which reduces (not eliminates) hallucination.',
  },
  {
    q: 'A 7B model in FP16 uses 14 GB. How much in INT4, and what changed?',
    options: [
      '3.5 GB; only the bytes per weight — same 7B parameters.',
      '7 GB; half the parameters were removed.',
      '28 GB; INT4 needs more calibration data.',
      '14 GB; quantization does not change memory.',
    ],
    answer: 0,
    explain:
      'INT4 is 0.5 bytes per weight vs 2 for FP16, so 7B × 0.5 = 3.5 GB. The parameter count is unchanged — only the bytes per weight changed.',
  },
  {
    q: 'LoRA with d = k = 4096, r = 8 trains ~0.39% of the parameters of full fine-tuning. What does LoRA shrink — the deployed model or the training cost?',
    options: [
      'The deployed model — the base weights get smaller.',
      'The training cost — only the small B·A patch is trained; the base model size is unchanged.',
      'The context window.',
      'The number of attention heads.',
    ],
    answer: 1,
    explain:
      'LoRA freezes W₀ and trains only ΔW = B·A (65,536 parameters here). The patch can merge back into W₀, so the deployed model is the same size — what shrank is the cost of adapting it.',
  },
  {
    q: 'When would you distill instead of quantize?',
    options: [
      'When you need a genuinely smaller, faster model that behaves like the big one — not just the same model stored in fewer bits.',
      'When you want the same model to run cheaper on a laptop.',
      'When you have no training data at all.',
      'Distillation and quantization are the same thing.',
    ],
    answer: 0,
    explain:
      'Quantization keeps the same architecture and parameter count in fewer bits. Distillation trains a genuinely smaller student to imitate the teacher, so it is smaller and faster at inference.',
  },
{
    q: 'Why does an n-gram model struggle with longer context?',
    options: [
      'It can only count words, and the number of possible sequences grows exponentially with length, so almost every longer sequence has a count of zero.',
      'It runs out of memory because it stores every word as a vector.',
      'It processes words one at a time and the gradient vanishes.',
      'It was designed before computers could handle text at all.',
    ],
    answer: 0,
    explain:
      'Sparsity: with a vocabulary of V words there are V^n possible n-grams, so the table grows exponentially while training text grows linearly. Unseen sequences get probability zero, and the model cannot generalise from one word to a similar one.',
  },
  {
    q: 'What two problems did the transformer remove at once by dropping recurrence?',
    options: [
      'Sparsity and the need for training data.',
      'The sequential bottleneck (no parallel processing) and the vanishing gradient over long distances.',
      'The need for embeddings and the need for attention.',
      'The cost of GPUs and the size of the vocabulary.',
    ],
    answer: 1,
    explain:
      'In an RNN, word n must wait for word n-1, so training cannot parallelise across the sequence, and the training signal shrinks by a factor below 1 at each step. Attention connects every pair of positions in one step, so both problems disappear together — the path length between any two words becomes 1.',
  },
  {
    q: 'What did pretraining plus scale (the GPT lineage) unlock that earlier models could not do?',
    options: [
      'A single model that handles many tasks, including learning new tasks from examples in the prompt with no weight updates.',
      'A model that no longer needs any training data.',
      'A model that predicts the next token without using probabilities.',
      'A model that reads text without tokenizing it first.',
    ],
    answer: 0,
    explain:
      'GPT-2 showed a pretrained model generating coherent text with no task-specific training, and GPT-3 (2020, 175B parameters) showed in-context learning: new tasks picked up from examples in the prompt. One pretrained model replaced the previous era of one model per task.',
  },
{
    q: 'What is chain-of-thought, mechanically?',
    options: [
      'A separate reasoning module inside the model that runs before generation starts.',
      'The model generating intermediate reasoning tokens before its answer, so each later token is conditioned on the earlier steps.',
      'Retraining the model on the question before answering it.',
      'Running the same prompt through a bigger model and a smaller model and averaging their weights.',
    ],
    answer: 1,
    explain:
      'Chain-of-thought is ordinary next-token prediction: the reasoning steps are generated tokens that enter the context window, and the answer is conditioned on them. No weights change and no separate module is involved.',
  },
  {
    q: 'In self-consistency, you sample 5 chains and take the majority answer. When does voting help?',
    options: [
      'Always — more samples can only improve accuracy.',
      'When each chain is more likely right than wrong (p > 0.5) and their errors are largely uncorrelated; if the model misunderstands the question the same way every time, the majority is confidently wrong.',
      'Only when temperature is 0, so every chain is identical.',
      'Only for factual questions, never for maths or code.',
    ],
    answer: 1,
    explain:
      'Majority voting lifts accuracy only if a single chain beats chance (p > 0.5) and errors differ across chains. Correlated errors — the same misunderstanding in every chain — survive the vote, and at T = 0 all chains would be identical anyway.',
  },
  {
    q: 'Why is verification often easier than generation, and what is the strongest form of it?',
    options: [
      'Verification is easier because the verifier model is always bigger; the strongest form is asking the model to re-read its answer.',
      'Checking a candidate (recomputing, running tests, looking up a source) is usually cheaper than producing it from scratch; the strongest form is tool-based checking, where execution — not another guess — decides.',
      'Verification and generation cost the same; the strongest form is sampling more chains.',
      'Verification is only possible for code, and the strongest form is majority voting.',
    ],
    answer: 1,
    explain:
      'A candidate answer can be checked by recomputation, unit tests, or a retrieved source far more cheaply than it was generated. Tool-based checking is strongest because a passing test suite is decided by execution, while self-verification inherits the generator’s blind spots.',
  },
{
    q: 'A 224x224 image is cut into 16x16 patches. How many image tokens does it produce, and what happens if the patch size is halved to 8?',
    options: [
      '196 tokens; halving the patch size quadruples the count to 784.',
      '196 tokens; halving the patch size doubles the count to 392.',
      '256 tokens; halving the patch size halves the count to 128.',
      '14 tokens; halving the patch size makes no difference to the count.',
    ],
    answer: 0,
    explain:
      'N_patches = (H/P) x (W/P): (224/16) x (224/16) = 14 x 14 = 196. Halving P doubles each factor, so the total quadruples: (224/8) x (224/8) = 28 x 28 = 784.',
  },
  {
    q: 'What is the difference between a natively multimodal model and a bolted-on one?',
    options: [
      'A native model is trained jointly on all modalities in one transformer; a bolted-on model wires a separate encoder into a pre-trained text model, usually through a projector.',
      'A native model only handles text and images; a bolted-on model handles audio too.',
      'A bolted-on model is always more accurate because its text model is frozen.',
      'There is no difference; the terms describe the same architecture.',
    ],
    answer: 0,
    explain:
      'Native means joint training with shared representations, so information flows both ways. Bolted-on reuses a frozen text model and translates encoder outputs into its embedding space via a projector — cheap, but the projector is a narrow bridge and the text model cannot adapt to vision.',
  },
  {
    q: 'Why do multimodal models often fail at counting objects in a photo?',
    options: [
      'Counting needs precise individuation, and a patch grid smears small objects together or splits one object across patches, destroying count information.',
      'The model has no arithmetic ability at all.',
      'Counting requires a separate vision model that is never included.',
      'The model counts correctly but the answer is always rounded down.',
    ],
    answer: 0,
    explain:
      'There is no separate counting mechanism — the model guesses from patch vectors that were never designed to preserve counts. The failure is in the pixels-to-tokens conversion, and no amount of transformer depth recovers information the tokens discarded.',
  },
{
    q: 'Why does the KV cache store keys and values, but not queries?',
    options: [
      'Queries are too large to store.',
      'A token’s query is used exactly once, when that token is generated; its key and value are reused by every later token.',
      'Queries are recomputed by the feed-forward network, not by attention.',
      'The cache only stores vectors from the first layer, where queries do not exist yet.',
    ],
    answer: 1,
    explain:
      'Each future token compares its own fresh query against all past keys and takes a mix of all past values. Caching a query would save nothing, because no later step ever needs it again.',
  },
  {
    q: 'A model has 32 layers, 32 KV heads, head dimension 128, and stores K/V in bf16 (2 bytes). Roughly how much cache does one token need?',
    options: [
      'About 16 KiB.',
      'About 128 KiB.',
      'About 512 KiB.',
      'About 2 MiB.',
    ],
    answer: 2,
    explain:
      'Bytes per token = 2 × L × H × dₕ × b = 2 × 32 × 32 × 128 × 2 = 524,288 bytes, about 512 KiB. Multiply by context length for the whole cache.',
  },
  {
    q: 'Two requests share the same 1,000-token system prompt, but the second request changes one word near the start of the prompt. What happens to prefix caching?',
    options: [
      'Nothing changes — the whole cached prefix is still reused.',
      'Only the changed token is recomputed; everything after it is reused.',
      'The cache is reusable only up to the first changed token; everything after it must be recomputed.',
      'The cache is discarded entirely and both requests start from scratch.',
    ],
    answer: 2,
    explain:
      'From layer 2 onward, each token’s K and V depend on the tokens before it through attention, so a change early in the prompt changes the K/V of every token after it. Put stable shared content first and per-user details last.',
  },
{
    q: 'Two models are compared on the same benchmark, but one was run zero-shot with greedy decoding and the other five-shot at temperature 0.7. Why is the comparison unreliable?',
    options: [
      'Because the benchmark questions were different for each model.',
      'Because prompt format, shot count, and sampling settings all change the score — results are only comparable under identical conditions.',
      'Because greedy decoding always gives the wrong answer.',
      'Because few-shot prompting is cheating and its scores must be discarded.',
    ],
    answer: 1,
    explain:
      'The harness settings are part of the measurement: few-shot examples teach the format, and sampling adds noise. A score only means something with its conditions attached, and two scores measured differently cannot be ranked against each other.',
  },
  {
    q: 'A model scores 70% on a 100-question benchmark. Roughly what is the 95% confidence interval, and what does it imply about a rival at 73%?',
    options: [
      'About 69–71%; the 3-point lead is a clear win.',
      'About 61–79%; the 3-point lead is inside the noise and proves nothing.',
      'About 0–100%; benchmarks this small are meaningless.',
      'Exactly 70%; a benchmark score has no uncertainty.',
    ],
    answer: 1,
    explain:
      'SE = sqrt(0.70 × 0.30 / 100) ≈ 0.046, so the 95% interval is roughly 70% ± 9 points (61–79%). A 3-point gap on 100 questions is far smaller than the uncertainty — you would need a much bigger test to resolve it.',
  },
  {
    q: 'A benchmark question set was accidentally included in a model’s training data. What is this called, and what does it do to the score?',
    options: [
      'Calibration; it makes the score more trustworthy.',
      'Contamination; it inflates the score, because the benchmark starts measuring recall of seen answers instead of generalisation.',
      'Goodhart’s law; it makes the model refuse to answer.',
      'Position bias; it makes the judge prefer the first answer.',
    ],
    answer: 1,
    explain:
      'Contamination is test data leaking into training data. The model can recall answers it has seen rather than solving unseen questions, so the score overstates its ability — which is why fresh, private evals written after the training cutoff matter.',
  },
{
    q: "A single neuron in a trained language model fires for French text, HTML tags, and mentions of bridges. What is this called?",
    options: [
      "Superposition — the model has more features than neurons",
      "Polysemanticity — one neuron representing many unrelated features",
      "Clamping — forcing a feature to an artificially high value",
      "K-composition — one head changing another head's keys",
    ],
    answer: 1,
    explain: "Polysemanticity is one neuron firing for many unrelated features. Superposition is the underlying cause (more features than dimensions forces sharing), but the observed fact — one neuron, many meanings — is polysemanticity.",
  },
  {
    q: "In Anthropic's 2024 Scaling Monosemanticity work, what did clamping the Golden Gate Bridge feature to 10× its maximum activation demonstrate?",
    options: [
      "That the feature was a bystander with no effect on behaviour",
      "That sparse autoencoders can reconstruct activations with zero error",
      "That the feature causally influences behaviour — the model brought up the bridge unprompted and claimed to be it",
      "That the model had memorised the Golden Gate Bridge from training data",
    ],
    answer: 2,
    explain: "Clamping is a causal test: if changing a feature changes the output in the direction its label predicts, the feature is a lever, not just a correlation. The bridge feature passed — Golden Gate Claude steered every answer toward the bridge.",
  },
  {
    q: "An induction head completes the pattern [A][B] ... [A] → [B]. What does the previous-token head in the same circuit do?",
    options: [
      "It copies the token B into the prediction directly",
      "It attends to the token just before each position and writes that token's identity into the current position, so the induction head can search by it",
      "It suppresses the feature for A so the model does not repeat itself",
      "It stores the whole [A][B] pair in the KV cache for later layers",
    ],
    answer: 1,
    explain: "The previous-token head writes a label (whose previous token was A) into the residual stream; the induction head builds its keys from that label, so its query for A matches exactly the earlier positions whose previous token was A. Neither head works without the other.",
  },
{
    q: 'Training a model in mixed precision with Adam needs about 16 bytes per parameter. Which part is the biggest?',
    options: [
      'The weights themselves, at 2 bytes per parameter.',
      'The gradients, at 2 bytes per parameter.',
      'The optimizer state, at 12 bytes per parameter: a FP32 master copy plus Adam\u2019s two running averages.',
      'The activations, at 12 bytes per parameter.',
    ],
    answer: 2,
    explain:
      'Weights cost 2 bytes and gradients 2 bytes, but Adam\u2019s optimizer state costs 12 bytes per parameter (4 FP32 master copy + 4 first moment + 4 second moment) — three quarters of the total. That is why ZeRO-1, which shards only the optimizer state, buys so much.',
  },
  {
    q: 'Why does the standard recipe put tensor parallelism inside a node (on NVLink) rather than across nodes?',
    options: [
      'Tensor parallelism only works on a single GPU.',
      'It is the most communication-heavy form of parallelism — it exchanges data inside every layer, on every pass — so it needs the fastest interconnect.',
      'Tensor parallelism uses no communication at all.',
      'NVLink is the only link that can carry gradients.',
    ],
    answer: 1,
    explain:
      'Tensor parallelism splits individual layers\u2019 matrices, so the slices must be combined (all-reduce/all-gather) inside every layer, every forward and backward pass. That traffic can only afford NVLink at 1.8 TB/s per GPU, not the 800 Gb/s scale-out network.',
  },
  {
    q: 'A 70B model is trained with ZeRO-3 across 64 GPUs. Roughly how much training state does each GPU hold?',
    options: [
      '112 GB — ZeRO-3 does not reduce memory.',
      '29 GB — that is ZeRO-1.',
      'About 1.75 GB: 16 bytes \u00d7 70B / 64.',
      '140 GB — the size of the gradients alone.',
    ],
    answer: 2,
    explain:
      'ZeRO-3 shards everything: 16P/N = 16 \u00d7 70\u00d710\u2079 / 64 \u2248 1.75 GB per GPU, down from 112 GB under plain data parallelism. The saving is paid for in communication: weights must be gathered over the network before each layer is used.',
  },
{
    q: 'Why is deduplication an important step in building a pretraining dataset?',
    options: [
      'Duplicates make the file too large to download.',
      'Repeated text gets memorised, wastes compute on tokens that teach nothing new, and can leak benchmark answers into training.',
      'Duplicates are illegal under copyright law.',
      'Dedup is needed to convert HTML into plain text.',
    ],
    answer: 1,
    explain:
      'The three harms are memorisation (the model can reproduce repeated passages verbatim), wasted FLOPs (every repeated token costs the same 6·N compute as a fresh one), and evaluation contamination (a benchmark answer in the training data makes the benchmark measure recall, not generalisation).',
  },
  {
    q: 'Two documents have 100 distinct 5-word shingles each and share 80 of them. What is their Jaccard similarity, and what would a 0.8 near-dedup threshold do?',
    options: [
      'J = 0.80 — exactly at the threshold, so one copy would be dropped.',
      'J = 0.67 — below the threshold, so both copies survive.',
      'J = 0.80 — but the threshold only applies to exact duplicates, so both survive.',
      'J = 1.60 — above the threshold, so both copies are dropped.',
    ],
    answer: 1,
    explain:
      'J = |A ∩ B| / |A ∪ B| = 80 / (100 + 100 − 80) = 80 / 120 ≈ 0.67. The union counts shared shingles once, so the similarity is lower than the raw overlap count suggests. At 0.67, below a 0.8 threshold, both documents survive.',
  },
  {
    q: 'What is the main risk of training a model mostly on synthetic data generated by other models?',
    options: [
      'Synthetic data is always factually wrong.',
      'Model collapse: errors and quirks compound across generations, diversity narrows, and the model mostly reinforces what it already finds probable.',
      'Synthetic data cannot be tokenised.',
      'Synthetic data makes training slower because it is larger than human text.',
    ],
    answer: 1,
    explain:
      'Each generation inherits the previous one’s blind spots more strongly, rare phrasings and minority viewpoints wash out, and since generated text is by construction what the model already finds probable, it teaches little that is new. Synthetic data is safest where correctness can be checked automatically, e.g. maths answers and code that runs.',
  },
{
    q: 'A MoE model has 47B total parameters but only 13B active per token. What does that mean for its cost per token?',
    options: [
      'It costs about as much per token as a 13B dense model, because only the active parameters do work.',
      'It costs about as much per token as a 47B dense model, because all parameters are stored.',
      'It costs nothing per token, because most experts are idle.',
      'It costs about as much as a 60B dense model, because routing adds 13B of overhead.',
    ],
    answer: 0,
    explain:
      'Cost per token follows active parameters, not total parameters. The 34B of idle experts cost memory (storage), not arithmetic per token.',
  },
  {
    q: 'Why does MoE training add an auxiliary load balancing loss, L_aux = α · N · Σ f_i · P_i?',
    options: [
      'To make the router faster at inference time.',
      'To stop the router collapsing onto a few favourite experts and starving the rest of gradient.',
      'To reduce the number of experts the model needs.',
      'To replace the cross-entropy loss on the next-token prediction.',
    ],
    answer: 1,
    explain:
      'Without it, a rich-get-richer loop forms: popular experts get more tokens and more gradient, and unchosen experts never improve. The loss is minimised at uniform routing (f_i = P_i = 1/N).',
  },
  {
    q: 'Linear attention replaces softmax attention with a running state S = Σ φ(k_j) · v_jᵀ. What does it gain, and what does it lose?',
    options: [
      'It gains exact recall of distant tokens and loses nothing.',
      'It gains linear O(n) cost in context length, but the fixed-size state summarises the past, so exact recall of a specific distant token gets worse.',
      'It gains a larger parameter count and loses training stability.',
      'It gains the ability to train without data and loses the feed-forward network.',
    ],
    answer: 1,
    explain:
      'The state S is fixed-size, so each token costs constant work and total cost is O(n). But a summary cannot reproduce one specific distant token verbatim the way dense attention can.',
  },

]
