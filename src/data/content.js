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
]
