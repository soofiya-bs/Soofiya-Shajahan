# Soofiya Shajahan, portfolio

Live site: https://soofiya-shajahan.vercel.app

A portfolio with three engineering case studies and two working demos: a rotating signed QR code, and an assistant that answers only from the site's own content.

## How it fits together

```mermaid
flowchart LR
  content["content/*.ts<br/>typed facts"] --> pages["Static pages<br/>home and case studies"]
  content --> knowledge["Assistant knowledge"]
  pages --> visitor["Visitor's browser"]
  visitor --> qr["QR demo<br/>Web Crypto, in the browser"]
  visitor -->|question| route["/api/ask<br/>origin, size and length checks"]
  route --> limits["Visitor limits and daily budget<br/>Upstash Redis"]
  limits --> claude["Claude API"]
  knowledge --> claude
  claude --> check["Check the reply and its sources"]
  check --> visitor
```

## Set up

You need Node.js 20.9 or newer.

```
npm install
npm run dev
```

Open http://localhost:3000. No settings are needed: the assistant stays hidden until it is configured.

| Command | What it does |
|---|---|
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript in strict mode |
| `npm test` | Unit tests for the QR logic, the assistant's limits and the content rules |
| `npm run build` then `npm run test:e2e` | Playwright tests, including accessibility checks. Set `PW_CHANNEL=chrome` to use your installed Chrome |
| `npm run eval` | Asks the real assistant the test questions. Needs an API key and costs a small amount |

## Change the content

- Text and facts: `content/`
- Resume: save as `public/soofiya-shajahan-resume.pdf`, without the phone number
- Portrait: save as `public/portrait.jpg`

The resume buttons and the portrait appear at the next build. Until then they are hidden.

## Turn on the assistant

Copy `.env.example` to `.env.local` (or use Vercel's environment settings) and fill in:

- `ASSISTANT_ENABLED=true`
- `ANTHROPIC_API_KEY`
- `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`, required in production because the limits must be shared between servers
- `ASSISTANT_DAILY_USD`, the daily spending cap

Then run `npm run eval`, and build again. The page shows the pass rate only if `evals/results.json` exists, and only a real run writes that file.

## Decisions

**Static pages.** Every page is built ahead of time. Only the menu, project filter, QR demo and question form add their own browser code.

**Content-Security-Policy with inline scripts.** Next.js puts its page data in inline scripts. A strict policy needs a new nonce for each request, which would make every page dynamic. This site shows no visitor content as HTML, so it keeps static pages and allows inline scripts. Everything else is limited to this site's own origin.

**All the content goes in the prompt.** The content is small enough to send whole, so there is no vector database to run or keep in step.

**The assistant's reply is not trusted either.** A reply is shown only if it cites a source that exists. Otherwise the visitor gets a fixed message with an email address. This can't prove that every sentence is right, which is what the test questions are for.

**Money is reserved before each call.** The worst-case cost is added to today's total first, and the unused part is returned afterwards. Requests arriving together can't pass the cap. If a call fails, the reserve is kept, so the total can only be too high.

**The QR demo is a simplification.** It makes and checks codes in one browser with a key that can't be exported. The real platform does this on a server and also checks the student's phone. The pattern is drawn from the signature and can't be scanned.

## Deploy

The project runs on Vercel without extra configuration. Set `NEXT_PUBLIC_SITE_URL` to the final address so that links, the sitemap and share images use it.
