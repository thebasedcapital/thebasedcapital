<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/tbc-header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="assets/tbc-header-light.svg">
  <img alt="TBC Research — Independent ML Systems & Weight-Space Lab" src="assets/tbc-header-light.svg" width="100%">
</picture>

<br>

**Site:** [tbcresearch.org](https://tbcresearch.org) · **Interactive Atlas:** [tbcresearch.org/atlas](https://tbcresearch.org/atlas/)

---

### Weight-Space Programming & Formal Verification

| Repository | Summary | Write-up |
| :--- | :--- | :--- |
| [**crystal**](https://github.com/thebasedcapital/crystal) | Zero-dependency pure-Rust GGUF weight engine: streaming quantizer, Klartag 0%-overhead rotator, deterministic zero-SGD SwiGLU rule splicer, bit-exact `.cpatch` diffs, and 25 Lean 4.37.1 theorems. | [tbcresearch.org](https://tbcresearch.org) |
| [**theseus**](https://github.com/thebasedcapital/theseus) | Checkpoint optionality & surgery-reserve diagnostics (Rust scanner + append-only evidence ledger) with streaming IBP dead-neuron bounds and SwiGLU splice headroom telemetry. | [Research note](https://tbcresearch.org/research/theseus/) |
| [**counterpoint**](https://github.com/thebasedcapital/counterpoint) | 0 fixed layers, 1 shared Continuous-ODE Neural VM: per-token dynamic routing (`DeltaNet`, `MQA`, `SwiGLU`, `COMMIT`, `WSP` firmware), `97.3 MB` INT4 on Apple M4 (`101–187 tok/s`), `1,024 B/tok` KV. | [Paper](https://github.com/thebasedcapital/counterpoint/blob/main/paper/PAPER.md) |

### Mechanistic Interpretability & Neural Decoders

| Repository | Summary | Write-up |
| :--- | :--- | :--- |
| [**sparse-weight-atlas**](https://github.com/thebasedcapital/sparse-weight-atlas) | All 393,216 nonzero MLP weights of OpenAI's `csp_yolo1` explained by executable Python rules found without an LLM (`17.3%` vs `15.0%` LLM baseline; `40.5%` on high-impact weights), plus `wsp-compiler` adapter. | [Atlas](https://tbcresearch.org/atlas/) · [Note](https://tbcresearch.org/research/sparse-weight-atlas/) |
| [**neural-decompile**](https://github.com/thebasedcapital/neural-decompile) | Self-stabilizing human intracortical BCI decoders (FALCON H1) compiled to streaming Rust (`1.04e-17` parity, `~11 µs/bin`), certified RNN extraction, and exact `{-1, 0, +1}` Moore-FSM splicing. | [Research note](https://tbcresearch.org/research/neural-decompile/) |

### Bare-Metal Inference & Hardware Kernels

| Repository | Summary | Write-up |
| :--- | :--- | :--- |
| [**ane-infer**](https://github.com/thebasedcapital/ane-infer) | Apple Neural Engine (ANE) LLM inference engine via reverse-engineered private APIs + Metal GPU shaders (`32 tok/s`, `3.6 TFLOPS` fused ANE mega-kernels). | [Research note](https://tbcresearch.org/research/ane-infer/) |
| [**ane-synth**](https://github.com/thebasedcapital/ane-synth) | Real-time neural synthesizer on Apple Neural Engine bypassing CoreML (`157 µs` latency, `79×` real-time). | [Research note](https://tbcresearch.org/research/ane-synth/) |
| [**latticemk**](https://github.com/thebasedcapital/latticemk) | Batch-1 INT4 decode megakernel on a 2018 Quadro RTX 4000 (`1.64×` over `llama.cpp` `Q4_0` on Qwen3-0.6B), with every dead end documented. | [Research note](https://tbcresearch.org/research/latticemk/) |
| [**ssd-apple-silicon**](https://github.com/thebasedcapital/ssd-apple-silicon) | Speculative Speculative Decoding on Apple Silicon M4: empirical roofline analysis of the `66.9 tok/s` MLX ceiling. | [Research note](https://tbcresearch.org/research/ssd-apple-silicon/) |
| [**morph-hrr**](https://github.com/thebasedcapital/morph-hrr) | Compositional HRR morpheme tokenizer for Apple MLX using circular-convolution prefix, root, and suffix bindings. | [Research note](https://tbcresearch.org/research/morph-hrr/) |

### Agent Systems, Compression & Standalone Studies

| Repository | Summary | Write-up |
| :--- | :--- | :--- |
| [**nightcrawler**](https://github.com/thebasedcapital/nightcrawler) | Autonomous overnight research loop for Claude Code: episodic execution, arXiv + Semantic Scholar monitoring, and structured handoffs. | [Research note](https://tbcresearch.org/research/nightcrawler/) |
| [**brainbox**](https://github.com/thebasedcapital/brainbox) | Local Hebbian procedural memory for coding agents that learns file/tool/fix co-occurrence before search. | [Research note](https://tbcresearch.org/research/brainbox/) |
| [**halo**](https://github.com/thebasedcapital/halo) | Zero-dependency pure-integer C++20 lossless archive and AI model-weight vault (GGUF, Safetensors, FASTQ). | [Research note](https://tbcresearch.org/research/halo/) |
| [**experiments**](https://github.com/thebasedcapital/experiments) | Standalone ML systems, quantization, and inference experiments from TBC Research. | [tbcresearch.org](https://tbcresearch.org) |
