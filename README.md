<p align="center">
  <img src="assets/banner.png" alt="Salist Labs" width="100%" />
</p>

<h1 align="center">Salist Pocket</h1>

<p align="center">
  <strong>Built for Persian, ready for your device.</strong><br/>
  A compact 2.2B-parameter multimodal hybrid-attention model with Vision (512×512), Thinking mode, and Tool Calling — running 100% offline on phones and PCs via LiteRT-LM and GGUF.
</p>

<p align="center">
  <code>2.2B Parameters</code> · <code>24 Layers (18 GDN + 6 Full)</code> · <code>248K Vocabulary</code> · <code>262K Context</code> · <code>Vision 512×512</code>
</p>

<p align="center">
  <a href="https://salist.ir">Website</a> ·
  <a href="https://huggingface.co/sl-hapy/Salist-Pocket-2B">Hugging Face Weights</a> ·
  <a href="https://huggingface.co/spaces/sl-hapy/Salist-Pocket">Live Demo</a> ·
  <a href="https://huggingface.co/datasets/sl-hapy/salist-persian-benchmarks">Benchmarks</a> ·
  <a href="https://daramet.com/salist">Donate</a>
</p>

---

## Highlights

| Feature | Description |
| --- | --- |
| **Efficient by design** | 18 of 24 layers use a constant-size linear state, keeping memory flat `O(1)` as context grows. |
| **On-device and private** | Prompts, images, and documents never leave your machine — no account, no API key, no network needed. |
| **Multimodal & structured** | Understands `512×512` images alongside text, supports toggleable thinking, and handles structured JSON/tool outputs reliably. |
| **Small footprint** | From `1.29 GB` GGUF (`Q4_K_M`) to `2.12 GiB` multimodal LiteRT-LM (`INT8 + Vision`). |
| **262K context** | Up to `262,144` positions, kept affordable by the 3:1 hybrid layer mix. |
| **Persian-ready** | Continued pre-training and SFT on Persian and English, running entirely on your device. |

---

## Runs on Your Phone

Built as native **LiteRT-LM** packages for mobile hardware, bringing fast Persian text and visual understanding directly to your phone without relying on cloud servers:

- **The first Persian LiteRT-LM model:** Packaged for Google's on-device runtime with `INT8` weights and `512×512` Vision ready for phones.
- **INT8 for mobile fidelity:** `INT8` quantization preserves Persian fluency and visual accuracy on modern smartphones.
- **Offline & private:** Prompts never leave the phone, and it keeps working in airplane mode.
- **GGUF works too:** Load the GGUF builds in mobile apps such as **OffGrid AI**.

---

## Architecture

A 24-layer hybrid architecture that pairs gated linear-attention blocks with periodic full-attention checkpoints and a native `512×512` vision encoder — balancing constant-memory speed with accurate long-context recall.

<details>
<summary><strong>1. Layer Mix (18 Linear GDN + 6 Full Attention)</strong></summary>

Salist Pocket interleaves **18 Gated DeltaNet (GDN)** linear-attention layers with **6 full-attention** layers across a 24-layer stack:
- **18 Linear Layers (3 out of every 4 blocks):** Compress local syntax, phrasing, and short-to-medium context into a fixed-size recurrent state with `O(1)` memory per token.
- **6 Full-Attention Layers (layers 4, 8, 12, 16, 20, 24):** Perform exact global token-to-token attention to recover long-range dependencies, entity tracking, and precise retrieval across the full window.

| Spec | Value |
| --- | --- |
| Layer split | `18 + 6` |
| Full-attention interval | `4` |

</details>

<details>
<summary><strong>2. Linear Attention (Gated DeltaNet)</strong></summary>

Instead of appending to an ever-growing KV cache, the 18 GDN layers maintain a fixed-size recurrent state matrix — keeping both memory usage and per-token decode latency constant `O(1)` regardless of conversation length.
- **Adaptive Gating:** Learned input, forget, and output gates dynamically decide which facts to retain, update, or discard.
- **Local Conv + 16 Heads:** A causal depthwise 1D convolution (`kernel=4`) captures fine-grained local token order across 16 key/value heads (`head_dim=128`), especially effective for Persian morphology.

| Spec | Value |
| --- | --- |
| Conv kernel | `4` |
| Key / Value heads | `16 / 16` |
| Head dim | `128` |
| State growth | Constant per token `O(1)` |

</details>

<details>
<summary><strong>3. Full Attention (GQA)</strong></summary>

Every fourth block (layers `4, 8, 12, 16, 20, 24`) runs exact scaled dot-product attention across the entire active sequence:
- **4× Smaller KV Cache:** Grouped-Query Attention (`8` query heads sharing `2` KV heads, `head_dim=256`) cuts KV cache memory by 4×.
- **Output Gate & Partial RoPE:** A learned output gate filters each head's contribution, while partial rotary embeddings (`25%` of dimensions, `theta=10,000,000`) preserve long-range positional accuracy.

</details>

<details>
<summary><strong>4. FFN & Norms</strong></summary>

Each block pairs attention with a **SwiGLU** feed-forward network (`2,048 → 6,144 → 2,048` with `SiLU` gating), pre-normalized with `RMSNorm (eps=1e-6)` for stability even under `INT8`/`GGUF` quantization, plus `1` Multi-Token Prediction (`MTP`) layer for faster generation.

</details>

<details>
<summary><strong>5. Tokenizer & Context</strong></summary>

- **248,320-token BPE vocabulary** tuned for dense Persian and English tokenization.
- **Tied input/output embeddings** to minimize parameter overhead.
- **262,144 max positions** enabled by the 75% linear-attention stack.

</details>

<details>
<summary><strong>6. Vision Encoder (512×512)</strong></summary>

Salist Pocket pairs its 24-layer hybrid text backbone with a native Vision Transformer encoder and spatial patch-merger projector. Every `512×512` image is divided into patches, merged into `196` compact visual embeddings, and projected directly into the language model's embedding space — powering **Persian OCR**, **Scene QA**, and **Chart & UI reading** offline.

| Spec | Value |
| --- | --- |
| Input resolution | `512 × 512` |
| Visual tokens | `196` |
| LiteRT-LM encoder | `INT8` |
| GGUF projector | `mmproj-f16` |

</details>

---

## Benchmarks (150-Prompt Open Persian Suite)

Evaluated locally across **150 open Persian prompts** (`benchmarks/`) covering instruction following, tool execution, and cultural reasoning — compared side-by-side against **Qwen3.5 2B**, **Diba-mini**, and **LFM3 2B** under identical prompting and deterministic scoring.

Dataset on Hugging Face: [`sl-hapy/salist-persian-benchmarks`](https://huggingface.co/datasets/sl-hapy/salist-persian-benchmarks) · Local JSONL files: [`benchmarks/`](benchmarks/)

| Benchmark | Salist Pocket (2.2B) | Qwen3.5 2B (2.2B) | Diba-mini (~2B) | LFM3 2B (2B) |
| --- | :---: | :---: | :---: | :---: |
| **Total Score (150 prompts)** | **74.7%** | 56.0% | 22.0% | 15.3% |
| Persian IFEval (50 prompts) | 70.0% | **80.0%** | 18.0% | 10.0% |
| Persian Tool Suite (50 prompts) | **94.0%** | 30.0% | 30.0% | 30.0% |
| ↳ Tool Call Execution (35 prompts) | **97.1%** | 0.0% | 0.0% | 0.0% |
| ↳ Tool Restraint (15 prompts) | 86.7% | **100.0%** | **100.0%** | **100.0%** |
| Reasoning & Culture (50 prompts) | **60.0%** | 58.0% | 18.0% | 6.0% |
| ↳ Persian Math & Logic (15 prompts) | 80.0% | **86.7%** | 46.7% | 0.0% |
| ↳ Persian Idioms (15 prompts) | **40.0%** | **40.0%** | 0.0% | 6.7% |
| ↳ Pragmatics & Culture (10 prompts) | **50.0%** | 30.0% | 10.0% | 20.0% |
| ↳ Persian Knowledge & Code (10 prompts) | **70.0%** | **70.0%** | 10.0% | 0.0% |

---

## Builds & Compatible Apps

All GGUF quantizations and LiteRT-LM weights are hosted on Hugging Face: **[`sl-hapy/Salist-Pocket-2B`](https://huggingface.co/sl-hapy/Salist-Pocket-2B/tree/main)**

### Phone · LiteRT-LM

| Build | Format | Size | Notes |
| --- | --- | :---: | --- |
| `Salist-Pocket-vl-int8.litertlm` | `INT8 + Vision` | `2.12 GiB` | Full multimodal bundle (`512×512` Vision + INT8 decoder). |

### Computers · GGUF

| Build | Precision | Size | Notes |
| --- | --- | :---: | --- |
| `Salist-Pocket-Q4_K_M.gguf` | `4-bit` | `1.29 GB` | Smallest practical build for phones and low-memory laptops. |
| `Salist-Pocket-Q5_K_M.gguf` | `5-bit` | `1.42 GB` | Balanced quality upgrade over Q4. |
| `Salist-Pocket-Q6_K.gguf` | `6-bit` | `1.56 GB` | High-quality desktop default. |
| `Salist-Pocket-Q8_0.gguf` | `8-bit` | `2.01 GB` | Closest to full precision among quantized builds. |
| `Salist-Pocket-BF16.gguf` | `16-bit` | `3.78 GB` | Unquantized reference weights. |

### Compatible Apps

- **Android (LiteRT-LM):** [Google AI Edge Gallery](https://play.google.com/store/apps/details?id=com.google.ai.edge.gallery)
- **Android (GGUF):** [OffGrid AI](https://play.google.com/store/apps/details?id=es.offgridai.app)
- **Desktop (GGUF):** [LM Studio](https://lmstudio.ai) · [Ollama](https://ollama.com) · [llama.cpp](https://github.com/ggml-org/llama.cpp) · [Jan](https://jan.ai)

---

## Get Started

**CLI (`llama.cpp`)**
```bash
llama-cli -m Salist-Pocket-Q4_K_M.gguf \
  -p "Write a short summary in Persian." -n 256
```

**Local Server**
```bash
llama-server -m Salist-Pocket-Q4_K_M.gguf \
  --port 8080 --ctx-size 4096
```

**Python (`llama-cpp-python`)**
```python
from llama_cpp import Llama

llm = Llama(model_path="Salist-Pocket-Q4_K_M.gguf", n_ctx=4096)
out = llm("User: Hello\nAssistant:", max_tokens=128)
print(out["choices"][0]["text"])
```

**LiteRT-LM (Android)**
Load `Salist-Pocket-vl-int8.litertlm` directly in **Google AI Edge Gallery** for offline `512×512` Vision + Persian/English chat on-device.

---

## معرفی کوتاه (فارسی)

**سالیست پاکت (Salist Pocket)** یک مدل ۲.۲ میلیارد‌پارامتری چندوجهی با معماری توجه هیبریدی (۱۸ لایه توجه خطی GDN + ۶ لایه توجه کامل) و رمزگذار تصویر `۵۱۲×۵۱۲` است که به‌صورت کاملاً آفلاین روی گوشی (`LiteRT-LM`) و کامپیوتر (`GGUF`) اجرا می‌شود. این مدل با تمرکز ویژه بر زبان فارسی، درک تصویر، حالت تفکر و فراخوانی ابزار طراحی شده و در ارزیابی ۱۵۰ پرامپتی فارسی امتیاز **۷۴.۷٪** کسب کرده است.

---

## Support / Donate

If you find Salist Pocket useful, you can support future Persian on-device model releases:

- **Donate:** [https://daramet.com/salist](https://daramet.com/salist)

---

## License

Released under the [PolyForm Strict License 1.0.0](https://polyformproject.org/licenses/strict/1.0.0) (**Personal Use Only**).
Permitted solely for private, personal, non-commercial use. Modification, derivative works, commercial use, sale, and redistribution are strictly prohibited.

© 2026 Salist Labs. All rights reserved.
