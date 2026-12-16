# Local ComfyUI Hardware & Compatibility Report

Inspection date: 2026-12-15  
Scope: read-only hardware/runtime inspection and official documentation review. No software or models were installed or downloaded; no settings or configuration files were changed.

## Machine

| Item | Finding |
|---|---|
| OS | Windows 11 Home Single Language, x64, build 26300 |
| GPU | NVIDIA GeForce RTX 2050, compute capability 8.6 |
| Dedicated VRAM | 4,096 MiB (4 GiB) |
| NVIDIA driver | 610.91 (Windows driver 32.0.16.1091) |
| System RAM | 15.23 GiB usable/installed reading (nominal 16 GiB) |
| C: storage | 61.48 GiB free of 475.71 GiB |
| Python | Python 3.13.5 (`C:\Python313\python.exe`) and Python 3.12.7 (MSYS2 UCRT64) are present. A free-threaded Python 3.13.5 is also installed. |
| ComfyUI/PyTorch | Not found in the inspected Python environments; `comfy`, `comfy-mcp`, and `comfyui` commands were not found. `nvidia-smi` recognizes the RTX 2050. CUDA-enabled PyTorch availability was not confirmed. |

## Compatibility assessment

**Local ComfyUI is feasible for image generation, with tight GPU memory.** The 4 GB RTX 2050 and 16 GB RAM are sufficient to attempt local workflows, but high-detail portrait work at the final 1080 × 1920 size will need memory-conscious generation and likely tiled upscaling. Expect slower generations, limited simultaneous models, and occasional out-of-memory risk when adding ControlNet, high-resolution refinement, or multiple model stages. ComfyUI’s current project documentation claims its asynchronous weight streaming can run even large models on 4 GB VRAM plus 8 GB RAM; that is a project-wide capability statement, not a measured benchmark on this laptop, so actual speed and workflow compatibility remain unverified. [ComfyUI project](https://github.com/Comfy-Org/ComfyUI)

The installed Python 3.13.5 and 3.12.7 fit the current ComfyUI recommendation of Python 3.12–3.14. However, neither currently has PyTorch, ComfyUI, or the MCP server available. The NVIDIA driver is present; the actual CUDA/PyTorch stack still needs to be selected and verified if installation is later authorized. [ComfyUI installation notes](https://github.com/Comfy-Org/ComfyUI)

## Models that fit the goal and hardware

- **Best starting point: Stable Diffusion 1.5**, preferably a pruned EMA-only inference checkpoint or a carefully chosen illustration-oriented SD 1.5 fine-tune. The model card describes 512 × 512 training and identifies the EMA-only checkpoint as lower-VRAM and suitable for inference. Use it for initial composition at modest resolution, then upscale/refine in tiled passes. This is the most realistic route for repeated cinematic 2D illustration work on this GPU. The model uses CreativeML OpenRAIL-M terms, so check those conditions for the intended use. [SD 1.5 model card](https://huggingface.co/stable-diffusion-v1-5/stable-diffusion-v1-5)
- **Possible but constrained: SDXL Base 1.0**, used alone (skip the refiner initially), with low-memory/offload settings and conservative image dimensions. The official model card supports CPU offload for limited VRAM, but a 4 GB card leaves little headroom and will likely make generation slow. Treat it as an experiment, not a dependable default. [SDXL Base model card](https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0)
- **Not a practical first choice:** full-precision SD 3.5 Medium, FLUX, Qwen Image, and similar large newer models. ComfyUI has memory-streaming and quantization support, but this 4 GB laptop GPU is a severe performance constraint. A quantized/streamed variant could be explored later, but its speed and output quality on this machine cannot be promised from the information available.

For polished artwork, generate the painting without embedded captions or map labels, then add accurate typography and labels as separate graphics. Historical detail, maps, and inscriptions should be reviewed and corrected manually; image models can hallucinate text and geography. Model “open” status varies by license: check the specific checkpoint/derivative terms rather than assuming every open-weight file is unrestricted.

## Official ComfyUI MCP → Codex on Windows

Comfy Org’s first-party local server is **`comfy-mcp`**. It uses MCP over stdio and operates a local ComfyUI installation. Official prerequisites are Python 3.10+, `comfy-cli` 1.14.0+, a ComfyUI workspace, and a running ComfyUI for execution tools. Install steps (not performed): install `comfy-cli` and `comfy-mcp`, prepare/select a ComfyUI workspace, then start it with `comfy launch`. [Official local MCP documentation](https://docs.comfy.org/agent-tools/mcp#local-comfy-mcp-connection) · [Official server repository](https://github.com/Comfy-Org/comfy-mcp)

Codex uses a local MCP server entry in `%USERPROFILE%\.codex\config.toml`. The equivalent configuration, once the server is installed and `comfy-mcp` is on Codex’s PATH, is:

```toml
[mcp_servers.comfy-mcp]
command = "comfy-mcp"
```

If Codex cannot find the Comfy CLI through its environment, the server entry can include its absolute executable path:

```toml
[mcp_servers.comfy-mcp.env]
COMFY_BIN = "C:\\path\\to\\comfy.exe"
```

Alternatively register a stdio server through Codex’s CLI using `codex mcp add comfy-mcp -- comfy-mcp`, then restart/reload Codex and inspect it with `codex mcp list`. The MCP server does not itself start ComfyUI; start the local UI/runtime separately. The official server’s initial `server_info` tool is the connection check. [Comfy MCP setup](https://docs.comfy.org/agent-tools/mcp#installation) · [Codex MCP configuration overview](https://learn.chatgpt.com/docs/extend/mcp?surface=cli)

## Practical conclusion

This computer can run ComfyUI locally for 2D art, but expect a constrained workflow. SD 1.5 is the reliable place to begin; SDXL is a slower, memory-managed option to assess with a small pilot. The current free disk space is enough to prepare a basic setup and a limited model library, but should be monitored because checkpoints, caches, and output iterations accumulate quickly. Actual rendering speed is unknown until a model and workflow are installed and benchmarked.
