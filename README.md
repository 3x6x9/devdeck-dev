# DevDeck

DevDeck is a collection of browser-based developer utilities built with Next.js. It includes tools for encoding, parsing, formatting, generating, and converting common data.

## Tools

| Tool | What it does |
| --- | --- |
| QR Code Generator | Create QR codes from text, URLs, or Wi-Fi credentials. |
| UUID Generator | Generate one or more UUID v4 identifiers. |
| Password Generator | Generate passwords with configurable length and character sets. |
| Filler Text Generator | Create developer-themed placeholder text. |
| Base64 Encoder | Encode and decode Base64 text. |
| HTML Entity Encoder | Encode and decode HTML entities. |
| URL Encoder | Encode and decode URL components. |
| Hash Generator | Create SHA-1, SHA-256, SHA-384, or SHA-512 hashes. |
| JSON Formatter | Validate, format, and minify JSON. |
| URL Parser | Inspect URL components and query parameters. |
| JWT Decoder | Decode JWT headers and payloads. |
| Cron Parser | Inspect cron expression fields. |
| Unix Time Converter | Convert Unix timestamps to readable dates. |

The interface includes light and dark themes and adapts to smaller screens. Most tools run in the browser. The site also loads Vercel Analytics and Speed Insights.

## Requirements

- Node.js 20.9 or later
- npm

## Getting started

```bash
npm install
```

Set `SITE_URL` before starting or building the app. Next.js uses it for canonical metadata, the sitemap, and robots metadata.

For local development, create `.env.local` in the project root:

```dotenv
SITE_URL=http://localhost:3000
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run lint` | Run ESLint. |
| `npm run build` | Create a production build. |
| `npm start` | Serve the production build. Run `npm run build` first. |
| `npm run outdated` | Check for outdated dependencies. |
| `npm run update` | Update dependencies within the ranges in `package.json`. |

## Project structure

```text
app/                 Routes, page metadata, global styles, and site metadata
components/          Shared UI, theme, and analytics components
data/tools.js        Tool registry used to populate the dashboard
features/dashboard/  Dashboard components
features/tools/      Individual tool implementations and shared tool UI
hooks/               Shared React hooks
lib/                 Encoders, formatters, validators, schemas, and utilities
```

Each tool has a route under `app/tools/<tool>/` and an implementation under `features/tools/<tool>/`. Tool details such as its title, description, category, and dashboard visibility are maintained in `data/tools.js`.

## Adding a tool

1. Implement the tool in `features/tools/<tool>/`, reusing shared components from `features/tools/shared/` where appropriate.
2. Add a route at `app/tools/<tool>/page.js`. Keep it focused on page metadata and rendering the tool feature.
3. Add the tool's metadata and route to `data/tools.js`.
4. Put reusable validation, encoding, or formatting logic in the matching `lib/` directory.
5. Run `npm run lint` and `npm run build`.

Input-based tools can use `Ctrl+Enter` (or `Cmd+Enter` on macOS) to run their primary action and `Escape` to clear, where implemented.

## Deployment

DevDeck can be deployed to Vercel or another platform that supports Next.js. Configure `SITE_URL` to the public site URL in the deployment environment before building.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).
