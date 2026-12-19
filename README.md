# Object Identifier model pack 1.0.0

This folder is the complete repository root. Publish all files here together on the main branch. The 27 binary parts total 545,590,272 bytes. Each is at most 20 MiB. Keep the original filenames and binary contents. No Git LFS configuration is needed.

## Origin and license

Pretrained [SmolVLM-500M-Instruct](https://huggingface.co/HuggingFaceTB/SmolVLM-500M-Instruct) by Hugging Face, distributed as [Q8_0 GGUF files by ggml-org](https://huggingface.co/ggml-org/SmolVLM-500M-Instruct-GGUF/tree/72e986006ef53e37cdd3f6d4241c90b0f01df376). Apache License 2.0 included in LICENSE. The two files have been split for transport. The reassembled weights are unchanged. No additional training was performed.

## Verification and use

Run node verify.mjs with Node.js 20 or newer to verify parts and full hashes. Run node verify.mjs --assemble to create the two GGUF files in the ignored assembled directory. Both files are required by a compatible multimodal runtime such as llama.cpp with SmolVLM support. This repository contains model data only.

For automatic downloads, read manifest.json from a pinned commit, fetch part paths relative to that manifest, and concatenate in listed order, separately for each file. Verify sizes and SHA-256 before installing. Keep partial downloads separate from active files. Do not use a GitHub HTML page as a binary download URL.

This small general vision model can produce incorrect product names or model numbers. Cross-check printed identifiers and barcodes before reporting an exact match.

## Android model catalog

Edit [catalog.json](catalog.json) on the main branch to publish a new choice in Models. This is separate from the original manifest.json and legacy binary parts, which older apps still use. No weight files need to be committed for new entries. Clients cache the last valid list and download only selected weights from Hugging Face over Wi-Fi.

1. Copy a model entry. Give it a unique permanent lowercase id, display name and short description. Use a NEW id for any change of weights. Leave existing installed versions usable.
2. Set repo to the public Hugging Face owner/repository and revision to the full 40-character commit hash. Select two compatible single-file GGUF artifacts from its root, one language model and one matching vision projector. Use the exact filenames, byte lengths and LFS SHA-256 values from https://huggingface.co/api/models/OWNER/REPO?blobs=true . No custom URLs or commands are supported.
3. Check the license and test with the app's ARM64 llama.cpp runtime. Only supported architectures and compatible projectors work without an APK change. A model listing does not guarantee compatibility or adequate device memory.
4. Run node check-catalog.mjs --remote with Node 22+ to check formatting, remote sizes and GGUF headers. Commit catalog.json to main. Refresh Models in the app after GitHub caches expire.

Removing an entry hides it for new users. Devices with an installed copy can continue using it. Keep the compact default listed for new installations.
