# AI Learning — How LLMs Actually Work

An interactive React site teaching AI basics at engineer depth, focused on
large language models. No backend, no API keys — every demo runs in the
browser.

## Modules

1. **Next-token prediction** — `P(next token | previous tokens)`, cross-entropy loss `-log P(actual)`
2. **Tokens & embeddings** — tokenization, vectors, cosine similarity
3. **Attention / transformers** — scaled dot-product attention
4. **Training stages** — pretraining, supervised fine-tuning, RLHF
5. **Inference** — temperature softmax, sampling, hallucination, context windows
6. **LLMs as agents** — RAG, tools, memory, evals

## Interactive demos

- Type-your-own tokenizer (tokens / characters / words)
- Next-token distribution explorer with sampling
- Embedding neighbours with cosine similarities
- Attention weight explorer
- Temperature slider that recomputes softmax live from fixed logits
- 5-question quiz with scored answers and explanations

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The static output lands in `dist/`.
