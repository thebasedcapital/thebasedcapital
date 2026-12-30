<a href="https://tbcresearch.org">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/thebasedcapital/thebasedcapital/main/assets/tbc-header-dark-v2.svg" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/thebasedcapital/thebasedcapital/main/assets/tbc-header-light-v2.svg" />
    <img alt="TBC Research: Weight-space programming, bare-metal silicon, formal proofs, and neural decoders" src="https://raw.githubusercontent.com/thebasedcapital/thebasedcapital/main/assets/tbc-header-light-v2.svg" width="100%" />
  </picture>
</a>

<p>
  <strong><a href="https://tbcresearch.org">tbcresearch.org</a></strong>
  &nbsp;&middot;&nbsp;
  <a href="https://tbcresearch.org/atlas/">Sparse Weight Atlas</a>
  &nbsp;&middot;&nbsp;
  <a href="https://github.com/thebasedcapital?tab=repositories">All Repositories</a>
</p>

### Selected Work

<p>
  <a href="https://github.com/thebasedcapital/math"><code>math</code></a>: Machine-checked mathematics and number theory records, verified from first principles in Lean with no external libraries &middot; <a href="https://github.com/thebasedcapital/math/releases/tag/spsp-k500-lean-v1.0.0">Release</a><br />
  <a href="https://github.com/thebasedcapital/ane-infer"><code>ane-infer</code></a> <sup>&#9733;39</sup>: Apple Neural Engine LLM inference via reverse-engineered private APIs + Metal (<code>32 tok/s</code>, <code>3.6 TFLOPS</code>) &middot; <a href="https://tbcresearch.org/research/ane-infer/">Note</a><br />
  <a href="https://github.com/thebasedcapital/nightcrawler"><code>nightcrawler</code></a> <sup>&#9733;18</sup>: Autonomous overnight research loop for Claude Code with episodic execution &amp; paper synthesis &middot; <a href="https://tbcresearch.org/research/nightcrawler/">Note</a><br />
  <a href="https://github.com/thebasedcapital/brainbox"><code>brainbox</code></a> <sup>&#9733;15</sup>: Local Hebbian procedural memory for coding agents that recalls file/tool co-occurrence before search &middot; <a href="https://tbcresearch.org/research/brainbox/">Note</a><br />
  <a href="https://github.com/thebasedcapital/neural-decompile"><code>neural-decompile</code></a> <sup>&#9733;3</sup>: Self-stabilizing human intracortical BCI decoders (FALCON H1) compiled to streaming Rust (<code>~11 &micro;s/bin</code>) &middot; <a href="https://tbcresearch.org/research/neural-decompile/">Note</a>
</p>

### Research Catalogue

<details>
<summary><b>01 / Weight-Space Programming &amp; Formal Verification</b> &nbsp;&middot;&nbsp; 4 repos &middot; Formal proofs, GGUF surgery, Neural VM</summary>

- [**math**](https://github.com/thebasedcapital/math): Machine-checked proofs and number theory records verified from first principles in Lean with no external libraries, including the strongest known prime imposter and the 32nd Mersenne prime · [spsp-k500-lean](https://github.com/thebasedcapital/math/tree/main/spsp-k500-lean) · [spsp-k500-record](https://github.com/thebasedcapital/math/tree/main/spsp-k500-record) · [m32-lean4-pure-kernel](https://github.com/thebasedcapital/math/tree/main/m32-lean4-pure-kernel)
- [**crystal**](https://github.com/thebasedcapital/crystal): Zero-dependency pure-Rust GGUF weight engine: streaming quantizer, Klartag 0%-overhead rotator, zero-SGD SwiGLU rule splicer, bit-exact `.cpatch` diffs, and `25` Lean 4.37.1 theorems · [tbcresearch.org](https://tbcresearch.org)
- [**counterpoint**](https://github.com/thebasedcapital/counterpoint) <sup>★1</sup>: `0` fixed layers, `1` shared Continuous-ODE Neural VM: per-token dynamic routing, `97.3 MB` INT4 on Apple M4 (`101-187 tok/s`), `1,024 B/tok` KV · [Paper](https://github.com/thebasedcapital/counterpoint/blob/main/paper/PAPER.md)
- [**theseus**](https://github.com/thebasedcapital/theseus): Checkpoint optionality & surgery-reserve diagnostics (Rust scanner + append-only evidence ledger) with streaming IBP dead-neuron bounds · [Research note](https://tbcresearch.org/research/theseus/)

</details>

<details>
<summary><b>02 / Mechanistic Interpretability &amp; Neural Decoders</b> &nbsp;&middot;&nbsp; 2 repos &middot; Sparse Weight Atlas, intracortical BCI <sub>(&#9733;3)</sub></summary>

- [**sparse-weight-atlas**](https://github.com/thebasedcapital/sparse-weight-atlas): All `393,216` nonzero MLP weights of OpenAI's `csp_yolo1` explained by executable Python rules found without an LLM (`17.3%` vs `15.0%` LLM baseline; `40.5%` on high-impact weights) · [Interactive Atlas](https://tbcresearch.org/atlas/) · [Note](https://tbcresearch.org/research/sparse-weight-atlas/)
- [**neural-decompile**](https://github.com/thebasedcapital/neural-decompile) <sup>★3</sup>: Self-stabilizing human intracortical BCI decoders (FALCON H1) compiled to streaming Rust (`1.04e-17` parity, `~11 µs/bin`), certified RNN extraction, and exact `{-1, 0, +1}` Moore-FSM splicing · [Research note](https://tbcresearch.org/research/neural-decompile/)

</details>

<details>
<summary><b>03 / Bare-Metal Silicon &amp; Hardware Kernels</b> &nbsp;&middot;&nbsp; 5 repos &middot; Apple Neural Engine, MLX, CUDA <sub>(&#9733;53)</sub></summary>

- [**ane-infer**](https://github.com/thebasedcapital/ane-infer) <sup>★39</sup>: Apple Neural Engine LLM inference engine via reverse-engineered private APIs + Metal GPU shaders (`32 tok/s`, `3.6 TFLOPS` fused ANE mega-kernels) · [Research note](https://tbcresearch.org/research/ane-infer/)
- [**ane-synth**](https://github.com/thebasedcapital/ane-synth) <sup>★10</sup>: Real-time neural synthesizer on Apple Neural Engine bypassing CoreML (`157 µs` latency, `79×` real-time) · [Research note](https://tbcresearch.org/research/ane-synth/)
- [**ssd-apple-silicon**](https://github.com/thebasedcapital/ssd-apple-silicon) <sup>★3</sup>: Speculative Speculative Decoding on Apple Silicon M4: empirical roofline analysis of the `66.9 tok/s` MLX ceiling · [Research note](https://tbcresearch.org/research/ssd-apple-silicon/)
- [**latticemk**](https://github.com/thebasedcapital/latticemk): Batch-1 INT4 decode megakernel on a 2018 Quadro RTX 4000 (`1.64×` over `llama.cpp` `Q4_0` on Qwen3-0.6B), with every dead end documented · [Research note](https://tbcresearch.org/research/latticemk/)
- [**morph-hrr**](https://github.com/thebasedcapital/morph-hrr) <sup>★1</sup>: Compositional HRR morpheme tokenizer for Apple MLX using circular-convolution prefix, root, and suffix bindings · [Research note](https://tbcresearch.org/research/morph-hrr/)

</details>

<details>
<summary><b>04 / Autonomous Agents &amp; Lossless Vaults</b> &nbsp;&middot;&nbsp; 4 repos &middot; overnight loops, Hebbian memory, C++20 archive <sub>(&#9733;34)</sub></summary>

- [**nightcrawler**](https://github.com/thebasedcapital/nightcrawler) <sup>★18</sup>: Autonomous overnight research loop for Claude Code: episodic execution, arXiv + Semantic Scholar monitoring, and structured handoffs · [Research note](https://tbcresearch.org/research/nightcrawler/)
- [**brainbox**](https://github.com/thebasedcapital/brainbox) <sup>★15</sup>: Local Hebbian procedural memory for coding agents that learns file, tool, and fix co-occurrence before search · [Research note](https://tbcresearch.org/research/brainbox/)
- [**halo**](https://github.com/thebasedcapital/halo) <sup>★1</sup>: Zero-dependency pure-integer C++20 lossless archive and AI model-weight vault (GGUF, Safetensors, FASTQ) · [Research note](https://tbcresearch.org/research/halo/)
- [**experiments**](https://github.com/thebasedcapital/experiments): Standalone ML systems, quantization, and inference experiments from TBC Research · [tbcresearch.org](https://tbcresearch.org)

</details>

<br />

<p>
  <sub>TBC Research &middot; Ontario &middot; Open code, reproducible benchmarks &amp; negative results &middot; <a href="https://tbcresearch.org">tbcresearch.org</a></sub>
</p>
