<div align="center">

# promptHelper

**Turn a rough idea into a structured, model-specific prompt. Refine it, test it, and ship it.**

[Live Demo](https://prompt-helper.vercel.app) · [Report a Bug](https://github.com/yared2124/Prompt-helper/issues) · [Request a Feature](https://github.com/yared2124/Prompt-helper/issues)

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Tests](https://img.shields.io/badge/tests-Jest-C21325?logo=jest&logoColor=white)
![Deploy](https://img.shields.io/badge/deploy-Vercel-black?logo=vercel)

</div>

![promptHelper home page](docs/screenshot.jpg)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [API Reference](#api-reference)
- [Reliability and Performance](#reliability-and-performance)
- [Testing](#testing)
- [Deployment](#deployment)
- [Security and Privacy](#security-and-privacy)
- [Known Limitations](#known-limitations)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

A prompt that works well on one AI model often works poorly on another. Claude responds well to XML-tagged sections, ChatGPT to labelled headings, and DeepSeek to explicit reasoning steps.

**promptHelper** takes a plain-language goal and rewrites it into a prompt shaped for the model you choose. You pick a target model, a domain and an optimization strategy. The app generates the prompt, lets you refine it, and lets you run it against a live model so you can compare it with your original wording.

## Features

| Feature | Description |
| --- | --- |
| **10 target models** | Claude, ChatGPT, Gemini, DeepSeek, Grok, Mistral, LLaMA, Perplexity, Cohere and Qwen, each with its own prompt structure and selectable model variants. |
| **12 domains** | Coding, education, creative writing, research, business, art and design, data, AI and automation, health, language, legal and finance, and productivity. |
| **4 strategies** | Standard Smart, Token Saver, Production Strict and Deep Reasoning. |
| **AI refinement** | One-click adjustments (more concise, add edge cases, add examples, beginner friendly, strict schema only, deep reasoning) or your own instruction, with undo. |
| **Live sandbox** | Run the generated prompt and compare its output with the output of your original request. |
| **Prompt analysis** | Estimated token counts before and after, plus checks for a role, constraints and an output format. |
| **Local library** | Save prompts in your browser and import or export them as JSON. Nothing is stored on a server. |
| **Export and launch** | Copy the prompt, download it as Markdown or JSON, or copy it and open the target model's website. |
| **Resilient backend** | Multi-key rotation, model failover, response caching and request deduplication. See [Reliability and Performance](#reliability-and-performance). |

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| UI | React 18, Tailwind CSS, lucide-react |
| AI | Google Gemini via `@google/genai` |
| Testing | Jest, React Testing Library, ts-jest |
| Hosting and analytics | Vercel, Vercel Analytics, Speed Insights |

## Architecture

```mermaid
flowchart LR
    UI["React UI<br/>(selectors, input, output)"] --> Hooks["Hooks<br/>usePromptGenerator / useLibrary"]
    Hooks --> API["Next.js API routes<br/>generate · refine · test-prompt · health"]
    API --> LB["Load balancer<br/>cache · dedup · failover"]
    LB --> Gemini["Gemini API<br/>(multiple models and keys)"]
    Hooks --> Store[("Browser localStorage<br/>saved prompts")]
```

The browser never talks to Gemini directly. All model calls go through server-side API routes, which keep the API key private and route requests through the load balancer.

## Getting Started

### Prerequisites

- Node.js **18.17** or later
- npm
- A Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation

```bash
git clone https://github.com/yared2124/Prompt-helper.git
cd Prompt-helper
npm install
```

### Configuration

Copy the example environment file and add your key:

```bash
cp .env.example .env.local
```

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | Yes (or `GEMINI_API_KEYS`) | A single Gemini API key. |
| `GEMINI_API_KEYS` | No | Comma-separated list of keys. Requests are rotated across them to spread quota. |

> [!IMPORTANT]
> Keys are read only on the server. Never prefix them with `NEXT_PUBLIC_`, and never commit `.env.local`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run the test suite |
| `npm run test:coverage` | Run tests with a coverage report |

## Project Structure

```
.
├── app/
│   ├── api/
│   │   ├── generate/       Build a prompt from a request
│   │   ├── refine/         Apply a refinement instruction to a prompt
│   │   ├── test-prompt/    Run a prompt against the model (sandbox)
│   │   └── health/         Load balancer and cache status
│   ├── layout.tsx          Root layout, fonts, metadata
│   ├── page.tsx            Main application page
│   ├── error.tsx           Error boundary
│   ├── loading.tsx         Loading state
│   ├── not-found.tsx       404 page
│   ├── opengraph-image.tsx Social preview image
│   ├── robots.ts           robots.txt
│   └── sitemap.ts          sitemap.xml
├── components/             UI components (selectors, input, output, library, toast)
├── data/                   Model, domain, strategy and refinement definitions
├── hooks/                  usePromptGenerator, useLibrary
├── lib/
│   ├── cleanPrompt.ts      Output cleanup and formatting
│   └── loadBalancer.ts     Key rotation, failover, caching, deduplication
├── types/                  Shared TypeScript types
└── __tests__/              Jest test suites
```

## API Reference

All `POST` routes accept a JSON body and return JSON. Errors have the shape `{ "error": "message" }`.

### `POST /api/generate`

Builds a model-specific prompt from a plain-language request.

| Field | Type | Notes |
| --- | --- | --- |
| `userInput` | string | Required, 3 to 2,000 characters |
| `aiModelId` | string | Required, for example `claude` |
| `domainId` | string | Required, for example `coding` |
| `strategyId` | string | Optional, defaults to the standard strategy |
| `targetModel` | string | Optional specific model variant |

Returns `enhancedPrompt`, `tips`, token estimates and analysis metrics.

```bash
curl -X POST http://localhost:3000/api/generate \
  -H "Content-Type: application/json" \
  -d '{"userInput":"write a REST API for a todo app","aiModelId":"claude","domainId":"coding"}'
```

### `POST /api/refine`

Applies a refinement instruction to an existing prompt.

| Field | Type | Notes |
| --- | --- | --- |
| `currentPrompt` | string | Required, up to 12,000 characters |
| `refinementInstruction` | string | Required, up to 1,000 characters |
| `aiModelId`, `domainId` | string | Optional context |

### `POST /api/test-prompt`

Runs a prompt in the sandbox.

| Field | Type | Notes |
| --- | --- | --- |
| `prompt` | string | Required, up to 6,000 characters |
| `originalInput` | string | Optional, up to 2,000 characters |
| `compareOriginal` | boolean | Also run the original request for comparison |

Returns the generated response, a token count and the execution time.

### `GET /api/health`

Returns the load balancer's per-model health statistics and cache status. Useful for monitoring.

## Reliability and Performance

Requests to Gemini go through `lib/loadBalancer.ts`, which provides:

- **Multi-key load balancing.** Rotates across keys in `GEMINI_API_KEYS`.
- **Health-aware routing.** Tries the lowest-latency healthy model first.
- **Automatic failover.** If a model fails, times out or is rate limited, the next candidate model is tried.
- **Adaptive timeouts.** Stalled models are abandoned quickly instead of blocking the request.
- **Circuit breaker.** Failing models are skipped until a recovery period passes.
- **Response caching.** Identical requests are served from memory for 5 minutes.
- **In-flight deduplication.** Concurrent identical requests share one upstream call.

> [!NOTE]
> The cache and health state are held in memory. On serverless hosts each instance keeps its own state.

## Testing

```bash
npm test
npm run test:coverage
```

The suite covers utility functions, data integrity for models, domains and strategies, prompt formatting, the load balancer (key rotation, failover, health scoring, deduplication), UI components, the API routes with a mocked Gemini client, and an end-to-end flow from input to saved output.

## Deployment

The project is set up for [Vercel](https://vercel.com/).

1. Import the repository.
2. Add `GEMINI_API_KEY` (and optionally `GEMINI_API_KEYS`) under **Environment Variables**.
3. Deploy.

Any host that runs Next.js 14 also works: run `npm run build` then `npm start`.

## Security and Privacy

- The Gemini key stays on the server and is never sent to the browser.
- Inputs are length-limited and stripped of control characters.
- Responses include `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy` headers.
- Saved prompts live only in your browser's local storage.
- Prompts you generate or test are sent to Google's Gemini API, so don't enter secrets or confidential data.

## Known Limitations

- Token counts are estimates (about 4 characters per token), not exact tokenizer results.
- Generated prompts are often longer than the original request. The goal is clarity and structure, not shorter text.
- The sandbox runs prompts on Gemini, so its output shows how a prompt performs there, not on every target model.
- Output quality depends on the model and can vary between runs, so review a prompt before relying on it.
- Caching and failover state are per server instance and reset on restart.

## Contributing

Contributions are welcome.

1. Fork the repository and create a branch: `git checkout -b feature/my-change`
2. Make your changes and add tests where relevant.
3. Run the checks:
   ```bash
   npm run lint
   npm test
   ```
4. Commit using clear messages (for example `feat(api): add ...`, `fix(ui): ...`).
5. Open a pull request describing what changed and why.

## License

Released under the MIT License. Add a `LICENSE` file to the repository root to make the terms explicit.

---

<div align="center">

Built by [@TechYada21](https://t.me/Techyada21) · © 2026 promptHelper

</div>
