<p align="center">
  <img src="public/agentstack-logo.png" alt="AgentStack logo" width="96" height="96">
</p>

<h1 align="center">AgentStack</h1>

<p align="center">
  <a href="https://agentstack.dheerajbuilds.com"><img src="https://img.shields.io/website?url=https%3A%2F%2Fagentstack.dheerajbuilds.com&style=flat-square&label=site" alt="Website status"></a>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs" alt="Next.js 16">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/tools-200%2B-8B5CF6?style=flat-square" alt="200+ tools">
</p>

A compact, curated directory of 200+ tools for building, shipping, and operating AI products.

**Live site:** [agentstack.dheerajbuilds.com](https://agentstack.dheerajbuilds.com)

## What is included

- AI agents, coding agents, and agent operating systems
- Agent frameworks, harnesses, skills, protocols, and interfaces
- Local model runtimes and model-engineering tools
- Memory, retrieval, OCR, search, and knowledge-graph infrastructure
- Evaluation, observability, security, and general developer tooling

The catalog is maintained in [`src/app/tools.ts`](src/app/tools.ts). The website and [`llms.txt`](https://agentstack.dheerajbuilds.com/llms.txt) are generated from the same source, so entries stay synchronized.

## Stack

- Next.js 16
- React 19
- TypeScript
- Vercel, connected to this GitHub repository
- Cloudflare DNS for the custom domain

## Run locally

```bash
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Validate a production build

```bash
npm run lint
npm run build -- --webpack
```

## Contributing

Add or update tools in [`src/app/tools.ts`](src/app/tools.ts), keep each entry in the category matching its primary purpose, and submit a pull request.
