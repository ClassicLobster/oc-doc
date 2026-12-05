import { useMemo, useState } from 'react'

const BYTES = { FP32: 4, FP16: 2, INT8: 1, INT4: 0.5 }

function fmt(n) {
  return n.toLocaleString('en-US')
}

export default function ShrinkCalculator() {
  const [paramsB, setParamsB] = useState(7)
  const [dtype, setDtype] = useState('FP16')
  const [d, setD] = useState(4096)
  const [k, setK] = useState(4096)
  const [r, setR] = useState(8)

  const mem = useMemo(() => {
    const bytes = BYTES[dtype]
    const fp32 = paramsB * 4
    const gb = paramsB * bytes
    return { fp32, gb, ratio: fp32 / gb }
  }, [paramsB, dtype])

  const lora = useMemo(() => {
    const safeD = Math.max(1, d || 1)
    const safeK = Math.max(1, k || 1)
    const safeR = Math.max(1, Math.min(r || 1, Math.min(safeD, safeK)))
    const trainable = 2 * safeD * safeR
    const full = safeD * safeK
    return { trainable, full, pct: (trainable / full) * 100, safeR }
  }, [d, k, r])

  return (
    <div className="demo">
      <h3>Shrink calculator — exact arithmetic, live</h3>
      <p>
        Every number below is exact arithmetic (parameters &times; bytes per
        parameter), not a measured result. No quality-loss percentages: quality
        loss depends on the model, the method, and the calibration data.
      </p>

      <p>
        <strong>Quantization: fewer bits per weight</strong>
      </p>
      <label htmlFor="shrink-params">
        Parameters: {paramsB}B
      </label>
      <input
        id="shrink-params"
        type="range"
        min="1"
        max="70"
        step="1"
        value={paramsB}
        onChange={(e) => setParamsB(parseInt(e.target.value, 10))}
      />
      <label htmlFor="shrink-dtype">Stored as:</label>
      <select
        id="shrink-dtype"
        value={dtype}
        onChange={(e) => setDtype(e.target.value)}
      >
        <option value="FP32">FP32 — 4 bytes per weight</option>
        <option value="FP16">FP16 / BF16 — 2 bytes per weight</option>
        <option value="INT8">INT8 — 1 byte per weight</option>
        <option value="INT4">INT4 — 0.5 bytes per weight</option>
      </select>
      <p>
        {paramsB}B parameters in {dtype} ={' '}
        <strong>{mem.gb.toFixed(1)} GB</strong>, vs {mem.fp32.toFixed(0)} GB
        in FP32 — {mem.ratio.toFixed(1)}&times; smaller. Same model, same
        parameter count; only the bytes per weight changed.
      </p>

      <p>
        <strong>LoRA: freeze the model, train a tiny patch</strong>
      </p>
      <label htmlFor="shrink-d">d (rows of W&#8320;):</label>
      <input
        id="shrink-d"
        type="number"
        min="1"
        value={d}
        onChange={(e) => setD(parseInt(e.target.value, 10) || 1)}
      />
      <label htmlFor="shrink-k">k (columns of W&#8320;):</label>
      <input
        id="shrink-k"
        type="number"
        min="1"
        value={k}
        onChange={(e) => setK(parseInt(e.target.value, 10) || 1)}
      />
      <label htmlFor="shrink-r">r (rank of the patch):</label>
      <input
        id="shrink-r"
        type="number"
        min="1"
        value={r}
        onChange={(e) => setR(parseInt(e.target.value, 10) || 1)}
      />
      <p>
        Trainable parameters: 2 &times; {fmt(d)} &times; {lora.safeR} ={' '}
        <strong>{fmt(lora.trainable)}</strong>, vs {fmt(lora.full)} for full
        fine-tuning — <strong>{lora.pct.toFixed(2)}%</strong> of the full
        count. LoRA shrinks the <em>training</em> cost, not the deployed
        model size: the patch merges back into W&#8320; at inference.
      </p>
    </div>
  )
}
