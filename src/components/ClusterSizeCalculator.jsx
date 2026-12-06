import { useMemo, useState } from 'react'

// Per-GPU figures from Module 14's verified table (SXM form factor).
// Memory in GB, HBM bandwidth in GB/s.
const GPUS = {
  H100: { label: 'H100 — 80 GB HBM3, 3.35 TB/s', memGB: 80, bwGBs: 3350 },
  H200: { label: 'H200 — 141 GB HBM3e, 4.8 TB/s', memGB: 141, bwGBs: 4800 },
  B200: { label: 'B200 — 192 GB HBM3e, 8 TB/s', memGB: 192, bwGBs: 8000 },
}

const DTYPE_BYTES = { BF16: 2, INT8: 1, INT4: 0.5 }

// GB200 NVL72 rack: 72 GPUs at 186 GB each in-rack (not the standalone
// B200's 192 GB), so 72 x 186 GB = 13,392 GB ~= 13.4 TB of HBM3e.
const NVL72_GPUS = 72
const NVL72_MEM_PER_GPU_GB = 186
const NVL72_TOTAL_GB = NVL72_GPUS * NVL72_MEM_PER_GPU_GB // 13,392 GB

function fmtGB(gb) {
  if (gb >= 1000) return `${(gb / 1000).toFixed(2)} TB`
  return `${gb.toFixed(1)} GB`
}

// Training state per GPU, in GB, for a model with paramsB billions of
// parameters sharded across n GPUs. Exact arithmetic from Module 14:
// ZeRO-0 (plain data parallelism): 16P per GPU, nothing sharded.
// ZeRO-1: 4P + 12P/N (shard optimizer state only).
// ZeRO-2: 2P + 14P/N (shard optimizer state + gradients).
// ZeRO-3: 16P/N (shard everything).
function perGpuTrainingGB(paramsB, zeroStage, n) {
  if (zeroStage === 0) return 16 * paramsB
  if (zeroStage === 1) return 4 * paramsB + (12 * paramsB) / n
  if (zeroStage === 2) return 2 * paramsB + (14 * paramsB) / n
  return (16 * paramsB) / n
}

export default function ClusterSizeCalculator() {
  const [paramsB, setParamsB] = useState(70)
  const [dtype, setDtype] = useState('BF16')
  const [gpu, setGpu] = useState('B200')
  const [mode, setMode] = useState('inference')
  const [zeroStage, setZeroStage] = useState(3)

  const calc = useMemo(() => {
    const gpuSpec = GPUS[gpu]
    const safeParamsB = Math.max(1, paramsB || 1)

    if (mode === 'inference') {
      // Inference needs the weights only: P x bytes per parameter.
      const totalGB = safeParamsB * DTYPE_BYTES[dtype]
      const gpusNeeded = Math.max(1, Math.ceil(totalGB / gpuSpec.memGB))
      const perGpuGB = totalGB / gpusNeeded
      // Single-request ceiling: decoding one token reads every weight
      // once, so tokens/sec ~= HBM bandwidth / weight size, before any
      // compute time. Batching many requests together amortises the read,
      // so real serving throughput is far higher.
      const tokenCeiling = gpuSpec.bwGBs / totalGB
      const perGpuAt72GB = totalGB / NVL72_GPUS
      const fitsNVL72 =
        totalGB <= NVL72_TOTAL_GB && perGpuAt72GB <= NVL72_MEM_PER_GPU_GB
      return {
        totalGB,
        gpusNeeded,
        perGpuGB,
        tokenCeiling,
        perGpuAt72GB,
        fitsNVL72,
      }
    }

    // Training needs the full 16 bytes per parameter of training state.
    const totalGB = safeParamsB * 16
    let gpusNeeded = null
    for (let n = 1; n <= 100000; n += 1) {
      if (perGpuTrainingGB(safeParamsB, zeroStage, n) <= gpuSpec.memGB) {
        gpusNeeded = n
        break
      }
    }
    // ZeRO-1 and ZeRO-2 leave part of the state replicated on every GPU
    // (4P and 2P respectively), so if that replicated part alone exceeds
    // one GPU's memory, no number of GPUs ever fits — the loop above
    // finds no n and gpusNeeded stays null. Only a higher ZeRO stage
    // (which shards the replicated part too) can fix that.
    const perGpuGB =
      gpusNeeded === null
        ? null
        : perGpuTrainingGB(safeParamsB, zeroStage, gpusNeeded)
    const perGpuAt72GB = perGpuTrainingGB(safeParamsB, zeroStage, NVL72_GPUS)
    const fitsNVL72 =
      totalGB <= NVL72_TOTAL_GB && perGpuAt72GB <= NVL72_MEM_PER_GPU_GB
    return {
      totalGB,
      gpusNeeded,
      perGpuGB,
      tokenCeiling: null,
      perGpuAt72GB,
      fitsNVL72,
    }
  }, [paramsB, dtype, gpu, mode, zeroStage])

  const gpuSpec = GPUS[gpu]

  return (
    <div className="demo">
      <h3>Cluster size calculator — exact arithmetic, live</h3>
      <p>
        Every number below is exact arithmetic from the formulas in this
        module (parameters &times; bytes per parameter, and the ZeRO
        sharding formulas), not a measured result. It leaves out
        activations, the KV cache, and the transiently gathered weights —
        so treat the GPU counts as a lower bound, not a complete cluster
        plan.
      </p>

      <label htmlFor="cluster-params">
        Parameters: {paramsB}B
      </label>
      <input
        id="cluster-params"
        type="range"
        min="1"
        max="1000"
        step="1"
        value={paramsB}
        onChange={(e) => setParamsB(parseInt(e.target.value, 10))}
      />
      <label htmlFor="cluster-params-text">Parameters (billions):</label>
      <input
        id="cluster-params-text"
        type="number"
        min="1"
        max="1000"
        value={paramsB}
        onChange={(e) => setParamsB(parseInt(e.target.value, 10) || 1)}
      />

      <label htmlFor="cluster-mode">Mode:</label>
      <select
        id="cluster-mode"
        value={mode}
        onChange={(e) => setMode(e.target.value)}
      >
        <option value="inference">Inference — weights only</option>
        <option value="training">
          Training — full 16 bytes per parameter
        </option>
      </select>

      {mode === 'inference' && (
        <>
          <label htmlFor="cluster-dtype">Stored as:</label>
          <select
            id="cluster-dtype"
            value={dtype}
            onChange={(e) => setDtype(e.target.value)}
          >
            <option value="BF16">BF16 — 2 bytes per weight</option>
            <option value="INT8">INT8 — 1 byte per weight</option>
            <option value="INT4">INT4 — 0.5 bytes per weight</option>
          </select>
        </>
      )}

      {mode === 'training' && (
        <>
          <label htmlFor="cluster-zero">ZeRO stage:</label>
          <select
            id="cluster-zero"
            value={zeroStage}
            onChange={(e) => setZeroStage(parseInt(e.target.value, 10))}
          >
            <option value="0">
              ZeRO-0 — plain data parallelism, nothing sharded (16P per GPU)
            </option>
            <option value="1">
              ZeRO-1 — shard optimizer state (4P + 12P/N)
            </option>
            <option value="2">
              ZeRO-2 — shard optimizer state + gradients (2P + 14P/N)
            </option>
            <option value="3">
              ZeRO-3 — shard everything (16P/N)
            </option>
          </select>
        </>
      )}

      <label htmlFor="cluster-gpu">GPU type:</label>
      <select
        id="cluster-gpu"
        value={gpu}
        onChange={(e) => setGpu(e.target.value)}
      >
        <option value="H100">{GPUS.H100.label}</option>
        <option value="H200">{GPUS.H200.label}</option>
        <option value="B200">{GPUS.B200.label}</option>
      </select>

      <div className="stats">
        <div className="stat">
          <strong>
            {mode === 'inference'
              ? `${fmtGB(calc.totalGB)} of weights`
              : `${fmtGB(calc.totalGB)} of training state`}
          </strong>
          {mode === 'inference'
            ? `${paramsB}B parameters × ${DTYPE_BYTES[dtype]} bytes (${dtype})`
            : `${paramsB}B parameters × 16 bytes`}
        </div>
        <div className="stat">
          <strong>
            {calc.gpusNeeded === null
              ? 'No fit at any scale'
              : `${calc.gpusNeeded} × ${gpu}`}
          </strong>
          GPUs needed
        </div>
        {calc.perGpuGB !== null && (
          <div className="stat">
            <strong>{calc.perGpuGB.toFixed(1)} GB per GPU</strong>
            {mode === 'training'
              ? `under ZeRO-${zeroStage} on ${calc.gpusNeeded} GPUs`
              : `weights per GPU on ${calc.gpusNeeded} GPUs`}
          </div>
        )}
        {mode === 'inference' && (
          <div className="stat">
            <strong>
              &asymp;{calc.tokenCeiling.toFixed(0)} tokens / sec
            </strong>
            single-request ceiling: {gpuSpec.bwGBs.toLocaleString('en-US')}{' '}
            GB/s bandwidth / {fmtGB(calc.totalGB)} of weights
          </div>
        )}
      </div>

      {calc.gpusNeeded === null && (
        <p className="explain">
          ZeRO-{zeroStage} leaves{' '}
          {zeroStage === 1 ? '4P' : '2P'} ={' '}
          {(zeroStage === 1 ? 4 : 2) * paramsB} GB replicated on every GPU,
          which alone exceeds one {gpu}&apos;s {gpuSpec.memGB} GB — so no
          number of GPUs fits. Move to a higher ZeRO stage, which shards
          the replicated part too.
        </p>
      )}

      <p className="result">
        {calc.fitsNVL72
          ? `Fits in one GB200 NVL72 rack: ${fmtGB(calc.totalGB)} of state against 13.4 TB (13,392 GB) of HBM, at ${calc.perGpuAt72GB.toFixed(1)} GB per GPU across 72 GPUs — inside the rack's 186 GB per GPU.`
          : `Does not fit in one GB200 NVL72 rack: ${fmtGB(calc.totalGB)} of state against 13.4 TB (13,392 GB) of HBM, at ${calc.perGpuAt72GB.toFixed(1)} GB per GPU across 72 GPUs — above the rack's 186 GB per GPU.`}
      </p>
      <p className="explain">
        The rack check uses 13.4 TB (72 &times; 186 GB in-rack), not 72
        &times; 192 GB — the 192 GB figure belongs to the standalone B200.
        Check it against the module: a 70B model in BF16 is 140 GB of
        weights, about 57 tokens/sec on one B200 (8,000 / 140), and a 7B
        model under ZeRO-3 on 64 GPUs holds 16 &times; 7 / 64 = 1.75 GB
        per GPU.
      </p>
    </div>
  )
}
