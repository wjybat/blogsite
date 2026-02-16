# Studio Notes

A personal blog and knowledge base built with Next.js App Router, MDX, and LLM-powered tools. It supports Markdown + code + math, and includes stubs for future access control.

## Features

- MDX rendering with math (KaTeX), tables, and code highlighting
- Image and media components for rich notes
- LLM endpoints for summaries, semantic search, and Q&A
- Public-only browsing with future visibility metadata

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Create an environment file:

```bash
copy .env.example .env.local
```

3. Start the dev server:

```bash
npm run dev
```

Open http://localhost:3000 in the browser.

## Notes Content

Add notes in the content/notes folder. Use frontmatter like:

```md
---
title: "Your Title"
date: "2026-02-06"
summary: "Short summary"
tags: ["tag1", "tag2"]
visibility: "public"
allowlist: []
denylist: []
---
```

## LLM API

Set these environment variables in .env.local:

- LLM_API_BASE_URL
- LLM_API_KEY
- LLM_MODEL

## Cloudflare Pages Deployment

1. Push the repository to your Git provider.
2. Create a Cloudflare Pages project and connect the repo.
3. Set the build command to:

```bash
npm run pages:build
```

4. Set the build output directory to:

```
.vercel/output/static
```

5. Add environment variables (LLM_API_BASE_URL, LLM_API_KEY, LLM_MODEL).
6. Deploy.

## Scripts

- npm run dev
- npm run build
- npm run start
- npm run lint
- npm run pages:build
