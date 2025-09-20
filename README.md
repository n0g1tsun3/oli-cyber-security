# oli-cyber-security

**oli-cyber-security** is a toolkit and data extraction suite for interacting with the [OliCyber](https://olicyber.it) training platform and related Italian cybersecurity competitions. It provides scripts and utilities to fetch, process, and analyze challenge data from the OliCyber API, supporting research, education, and CTF (Capture The Flag) preparation.

## Features

- Fetches and exports challenge data from the OliCyber API
- Easy setup and execution using [Bun](https://bun.sh)
- Modular structure for extending to other CTF platforms or data sources
- Useful for students, educators, and CTF teams

## Installation

```bash
bun install
```

## Usage

```bash
bun run index.ts
```

## Requirements

- [Bun](https://bun.sh) v1.2.16 or later
- Node.js 18+ (if using Bun’s Node compatibility)
- API credentials for the OliCyber platform (set as environment variables)

## Contributing

Contributions are welcome! Please open issues or pull requests for bug fixes, features, or documentation improvements.