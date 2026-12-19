# Object Identifier model pack 1.0.0

This folder is the complete repository root. Publish all files here together on the main branch. The 27 binary parts total 545,590,272 bytes. Each is at most 20 MiB. Keep the original filenames and binary contents. No Git LFS configuration is needed.

## Origin and license

Pretrained [SmolVLM-500M-Instruct](https://huggingface.co/HuggingFaceTB/SmolVLM-500M-Instruct) by Hugging Face, distributed as [Q8_0 GGUF files by ggml-org](https://huggingface.co/ggml-org/SmolVLM-500M-Instruct-GGUF/tree/72e986006ef53e37cdd3f6d4241c90b0f01df376). Apache License 2.0 included in LICENSE. The two files have been split for transport. The reassembled weights are unchanged. No additional training was performed.

## Verification and use

Run node verify.mjs with Node.js 20 or newer to verify parts and full hashes. Run node verify.mjs --assemble to create the two GGUF files in the ignored assembled directory. Both files are required by a compatible multimodal runtime such as llama.cpp with SmolVLM support. This repository contains model data only.

For automatic downloads, read manifest.json from a pinned commit, fetch part paths relative to that manifest, and concatenate in listed order, separately for each file. Verify sizes and SHA-256 before installing. Keep partial downloads separate from active files. Do not use a GitHub HTML page as a binary download URL.

This small general vision model can produce incorrect product names or model numbers. Cross-check printed identifiers and barcodes before reporting an exact match.
