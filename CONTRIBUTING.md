# Contributing

Thanks for helping improve the free SnapUI blocks.

## What belongs here

This repository contains only the 19 MIT-licensed SnapUI blocks. Pro block source stays on [snapui.dev](https://snapui.dev) and is not accepted here.

## How to propose a change

1. Open an issue describing the bug or improvement.
2. Keep the change inside the matching `registry/<name>/` source file.
3. Preserve the public install contract: each block remains a single React component that can be installed from `https://snapui.dev/r/<name>.json`.
4. Do not add build tooling, lockfiles, or `node_modules`.

## Style

- Keep interactions keyboard accessible.
- Respect `prefers-reduced-motion`.
- Do not copy source from other component libraries.

## License

By contributing, you agree that your contribution is licensed under the MIT License in this repository.
