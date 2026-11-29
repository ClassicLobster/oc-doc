export default function TransformerDiagram() {
  return (
    <figure className="diagram">
      <svg viewBox="0 0 640 480" role="img" aria-label="Diagram of one transformer block">
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="currentColor" />
          </marker>
        </defs>

        {/* Input */}
        <rect x="140" y="16" width="360" height="48" rx="8" fill="var(--accent-soft)" stroke="currentColor" />
        <text x="320" y="36" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">Token embeddings</text>
        <text x="320" y="55" textAnchor="middle" fill="var(--muted)" fontSize="12">+ positional encoding (e.g. RoPE)</text>

        <line x1="320" y1="64" x2="320" y2="88" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arrow)" />

        {/* Attention */}
        <rect x="140" y="88" width="360" height="48" rx="8" fill="var(--surface-2)" stroke="currentColor" />
        <text x="320" y="107" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">Multi-head self-attention</text>
        <text x="320" y="126" textAnchor="middle" fill="var(--muted)" fontSize="12">tokens exchange information (Q, K, V)</text>

        <line x1="320" y1="136" x2="320" y2="160" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arrow)" />

        {/* Add & Norm 1 */}
        <rect x="140" y="160" width="360" height="40" rx="8" fill="var(--surface-2)" stroke="currentColor" />
        <text x="320" y="185" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">Add &amp; Norm</text>

        <line x1="320" y1="200" x2="320" y2="224" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arrow)" />

        {/* Feed-forward */}
        <rect x="140" y="224" width="360" height="48" rx="8" fill="var(--surface-2)" stroke="currentColor" />
        <text x="320" y="243" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">Feed-forward network</text>
        <text x="320" y="262" textAnchor="middle" fill="var(--muted)" fontSize="12">each token processed on its own</text>

        <line x1="320" y1="272" x2="320" y2="296" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arrow)" />

        {/* Add & Norm 2 */}
        <rect x="140" y="296" width="360" height="40" rx="8" fill="var(--surface-2)" stroke="currentColor" />
        <text x="320" y="321" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">Add &amp; Norm</text>

        <line x1="320" y1="336" x2="320" y2="360" stroke="currentColor" strokeWidth="1.5" markerEnd="url(#arrow)" />

        {/* Output */}
        <rect x="140" y="360" width="360" height="48" rx="8" fill="var(--accent-soft)" stroke="currentColor" />
        <text x="320" y="379" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="700">Output (to next block)</text>
        <text x="320" y="398" textAnchor="middle" fill="var(--muted)" fontSize="12">stack N of these blocks</text>

        {/* Residual around attention: from input to Add & Norm 1 */}
        <path d="M 500 40 C 580 40, 580 180, 500 180" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#arrow)" />
        <text x="585" y="115" textAnchor="middle" fill="var(--muted)" fontSize="12">residual</text>

        {/* Residual around feed-forward: from Add & Norm 1 to Add & Norm 2 */}
        <path d="M 140 180 C 60 180, 60 316, 140 316" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#arrow)" />
        <text x="55" y="255" textAnchor="middle" fill="var(--muted)" fontSize="12">residual</text>

        <text x="320" y="450" textAnchor="middle" fill="var(--muted)" fontSize="12">One transformer block. The dashed lines are residual connections:</text>
        <text x="320" y="468" textAnchor="middle" fill="var(--muted)" fontSize="12">each sub-layer adds its output back to its input, which keeps gradients flowing.</text>
      </svg>
      <figcaption>One transformer block. Positional encoding is added at the input because attention itself has no sense of order.</figcaption>
    </figure>
  )
}
