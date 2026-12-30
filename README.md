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
  <a href="https://github.com/thebasedcapital/ane-infer"><code>ane-infer</code></a> <sup>&#9733;39</sup>: Running language models directly on Apple's Neural Engine, bypassing CoreML for bare-metal speed &middot; <a href="https://tbcresearch.org/research/ane-infer/">Note</a><br />
  <a href="https://github.com/thebasedcapital/nightcrawler"><code>nightcrawler</code></a> <sup>&#9733;18</sup>: An autonomous overnight research loop for coding agents that tracks papers, runs experiments, and writes morning handoffs &middot; <a href="https://tbcresearch.org/research/nightcrawler/">Note</a><br />
  <a href="https://github.com/thebasedcapital/brainbox"><code>brainbox</code></a> <sup>&#9733;15</sup>: Muscle memory for coding agents, learning which files and fixes belong together before your agent even searches &middot; <a href="https://tbcresearch.org/research/brainbox/">Note</a><br />
  <a href="https://github.com/thebasedcapital/neural-decompile"><code>neural-decompile</code></a> <sup>&#9733;3</sup>: Brain-computer interface decoders that adapt to signal drift on their own and compile to fast, auditable Rust &middot; <a href="https://tbcresearch.org/research/neural-decompile/">Note</a>
</p>

### Research Catalogue

<details>
<summary><b>01 / Weight-Space Programming &amp; Formal Verification</b> &nbsp;&middot;&nbsp; 4 repos &middot; Formal proofs, model surgery, neural computing</summary>

- [**math**](https://github.com/thebasedcapital/math): Machine-checked proofs and number theory records verified from first principles in Lean with no external libraries, including the strongest known prime imposter and the 32nd Mersenne prime · [spsp-k500-lean](https://github.com/thebasedcapital/math/tree/main/spsp-k500-lean) · [spsp-k500-record](https://github.com/thebasedcapital/math/tree/main/spsp-k500-record) · [m32-lean4-pure-kernel](https://github.com/thebasedcapital/math/tree/main/m32-lean4-pure-kernel)
- [**crystal**](https://github.com/thebasedcapital/crystal): A standalone Rust engine for inspecting, compressing, and reversibly editing neural network weights without retraining · [tbcresearch.org](https://tbcresearch.org)
- [**counterpoint**](https://github.com/thebasedcapital/counterpoint) <sup>★1</sup>: A language model built from a single shared layer that decides how much compute each token needs on the fly · [Paper](https://github.com/thebasedcapital/counterpoint/blob/main/paper/PAPER.md)
- [**theseus**](https://github.com/thebasedcapital/theseus): Tools to measure whether a trained model will survive compression, fine-tuning, or merging before you touch its weights · [Research note](https://tbcresearch.org/research/theseus/)

</details>

<details>
<summary><b>02 / Mechanistic Interpretability &amp; Neural Decoders</b> &nbsp;&middot;&nbsp; 4 repos &middot; Weight transparency, brain interfaces, cortical silicon <sub>(&#9733;3)</sub></summary>

- [**sparse-weight-atlas**](https://github.com/thebasedcapital/sparse-weight-atlas): Every active weight of a weight-sparse transformer explained by readable Python rules, discovered without an LLM · [Interactive Atlas](https://tbcresearch.org/atlas/) · [Note](https://tbcresearch.org/research/sparse-weight-atlas/)
- [**neural-decompile**](https://github.com/thebasedcapital/neural-decompile) <sup>★3</sup>: Self-stabilizing human brain-computer interface decoders compiled to fast, auditable Rust, with certified circuit extraction and repair · [Research note](https://tbcresearch.org/research/neural-decompile/)
- [**bci-ternary-silicon**](https://github.com/thebasedcapital/bci-ternary-silicon): Multiplier-free ternary GRU cortical decoder in Sky130HD silicon, verified from Lean 4 proofs to GDSII with 264-byte atomic updates across 2.9 years of neural drift · [Signoff](https://github.com/thebasedcapital/bci-ternary-silicon#verified-results)
- [**human-bci-bench**](https://github.com/thebasedcapital/human-bci-bench): Chronological clinical benchmarks on real human motor-cortex recordings (`DANDI:000950` and `DANDI:000954`) with physical anti-cheat verifiers and a 23.3 µs/bin streaming Rust runtime · [Leaderboards](https://github.com/thebasedcapital/human-bci-bench#task-02-causal-human-prosthetic-dandi000954)

</details>

<details>
<summary><b>03 / Bare-Metal Silicon &amp; Hardware Kernels</b> &nbsp;&middot;&nbsp; 5 repos &middot; Apple Neural Engine, Apple Silicon, GPU kernels <sub>(&#9733;53)</sub></summary>

- [**ane-infer**](https://github.com/thebasedcapital/ane-infer) <sup>★39</sup>: Language model inference running directly on Apple's Neural Engine and GPU shaders, bypassing CoreML · [Research note](https://tbcresearch.org/research/ane-infer/)
- [**ane-synth**](https://github.com/thebasedcapital/ane-synth) <sup>★10</sup>: A real-time neural audio synthesizer running straight on Apple's Neural Engine, far faster than live playback · [Research note](https://tbcresearch.org/research/ane-synth/)
- [**ssd-apple-silicon**](https://github.com/thebasedcapital/ssd-apple-silicon) <sup>★3</sup>: A deep look at speculative decoding on Apple Silicon, mapping the true hardware ceiling and why it happens · [Research note](https://tbcresearch.org/research/ssd-apple-silicon/)
- [**latticemk**](https://github.com/thebasedcapital/latticemk): A custom GPU decode kernel built for older workstation hardware, beating standard runtimes with every dead end documented · [Research note](https://tbcresearch.org/research/latticemk/)
- [**morph-hrr**](https://github.com/thebasedcapital/morph-hrr) <sup>★1</sup>: A compositional tokenizer for Apple Silicon that builds word representations directly from prefixes, roots, and suffixes · [Research note](https://tbcresearch.org/research/morph-hrr/)

</details>

<details>
<summary><b>04 / Autonomous Agents &amp; Lossless Vaults</b> &nbsp;&middot;&nbsp; 4 repos &middot; Research loops, agent memory, lossless storage <sub>(&#9733;34)</sub></summary>

- [**nightcrawler**](https://github.com/thebasedcapital/nightcrawler) <sup>★18</sup>: An autonomous overnight research loop for coding agents, combining paper tracking, experiments, and structured handoffs · [Research note](https://tbcresearch.org/research/nightcrawler/)
- [**brainbox**](https://github.com/thebasedcapital/brainbox) <sup>★15</sup>: Local procedural memory for coding agents that remembers which files, tools, and fixes go together before searching · [Research note](https://tbcresearch.org/research/brainbox/)
- [**halo**](https://github.com/thebasedcapital/halo) <sup>★1</sup>: A zero-dependency lossless archive and vault built specifically for AI model weights and scientific datasets · [Research note](https://tbcresearch.org/research/halo/)
- [**experiments**](https://github.com/thebasedcapital/experiments): Small, focused machine learning systems and inference prototypes from TBC Research · [tbcresearch.org](https://tbcresearch.org)

</details>

<br />

<p>
  <sub>TBC Research &middot; Ontario &middot; Open code, reproducible benchmarks &amp; negative results &middot; <a href="https://tbcresearch.org">tbcresearch.org</a></sub>
</p>
