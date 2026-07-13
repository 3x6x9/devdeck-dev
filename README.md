# DevDeck

DevDeck is a modern collection of developer utilities built with **Next.js 16**, **React 19**, and **Tailwind CSS v4**. It provides a fast, clean, and responsive interface for common development tasks such as encoding, formatting, parsing, generating, and converting data.

The project is designed around a feature-first architecture with reusable UI components and a consistent development workflow, making it easy to maintain and expand with new tools.

---

## Features

* Modern Next.js App Router architecture
* Feature-first project structure
* Shared tool layout and reusable UI components
* Consistent validation and transformation pipeline
* Responsive interface
* Dark mode support
* Keyboard shortcuts for supported tools
* Copy-to-clipboard functionality
* Easily extensible tool registry

---

## Tech Stack

### Framework

* Next.js 16
* React 19

### Styling

* Tailwind CSS v4
* shadcn/ui
* next-themes

### Validation

* Zod

### Utilities

* Web Crypto API
* QRCode
* Native URL API
* Clipboard API

---

## Current Tools

### Generators

* QR Code Generator
* UUID Generator
* Filler Text Generator

### Encoders & Decoders

* URL Encoder
* Base64 Encoder
* HTML Entity Encoder
* JWT Decoder
* Hash Generator

### Formatters

* JSON Formatter

### Parsers

* URL Parser
* Cron Parser

### Converters

* Unix Time Converter

---

## Project Structure

```text
app/
  page.js
  tools/
    <tool>/
      page.js

features/
  dashboard/
    ToolCard.jsx

  tools/
    ToolLayout.jsx

    shared/
      ToolInput.jsx
      ToolActions.jsx
      ToolError.jsx
      ToolOutput.jsx

    <tool>/

hooks/
  useTool.js

lib/
  constants.js

  encoding/
  formatting/
  validators/
  schemas/

data/
  tools.js
```

---

## Architecture

DevDeck follows a **feature-first architecture**.

Each tool is isolated inside its own feature directory while sharing common UI components and lifecycle logic.

### Route

Every tool has a dedicated route.

```text
app/tools/<tool>/page.js
```

The route contains only:

* metadata
* server component
* feature component

All client-side logic lives inside:

```text
features/tools/<tool>/
```

---

## Tool Registry

All tool metadata is defined in a single location:

```text
data/tools.js
```

Each tool entry includes:

* id
* title
* description
* href
* category
* accent
* tags
* featured
* icon

The registry powers:

* dashboard
* navigation
* tool discovery

---

## Validation Architecture

DevDeck uses a three-tier validation system.

### Tier 1

Simple generators or converters with minimal validation.

Examples:

* UUID Generator
* URL Encoder
* Filler Text Generator

Characteristics:

* no validators
* optional length limits
* direct transformation

---

### Tier 2

Functional validation before transformation.

Examples:

* JSON Formatter
* Base64 Encoder
* JWT Decoder
* Hash Generator
* HTML Entity Encoder
* URL Parser
* Cron Parser

Characteristics:

* dedicated validators
* parsing
* transformation
* formatted output

---

### Tier 3

Structured schema validation.

Example:

* QR Code Generator

Characteristics:

* Zod schemas
* schema validation
* reusable validation logic

---

## Shared Hook

Most tools use the shared lifecycle hook:

```text
hooks/useTool.js
```

Responsibilities include:

* input state
* output state
* error state
* copy status
* clear handling
* keyboard shortcuts
* clipboard feedback

---

## Keyboard Shortcuts

Input-based tools support:

| Shortcut     | Action                 |
| ------------ | ---------------------- |
| Ctrl + Enter | Primary action         |
| Cmd + Enter  | Primary action (macOS) |
| Escape       | Clear                  |

---

## Development Guidelines

### Keep page.js server-only

```text
app/tools/<tool>/page.js
```

Should only:

* export metadata
* render the feature component

Avoid:

* state
* hooks
* client logic

---

### Separate Responsibilities

Validation

```text
lib/validators/
```

Transformation

```text
lib/encoding/
```

Formatting

```text
lib/formatting/
```

Schemas

```text
lib/schemas/
```

UI

```text
features/tools/
```

---

## Tool Patterns

### Generator

```text
Options

Generate
Clear

Output
```

Examples:

* UUID Generator
* Filler Text Generator

---

### Converter

```text
Input

Encode
Decode
Clear

Output
```

Examples:

* URL Encoder
* HTML Entity Encoder

---

### Formatter

```text
Input

Format
Minify
Clear

Output
```

Example:

* JSON Formatter

---

### Parser

```text
Input

Parse
Clear

Structured Output
```

Examples:

* JWT Decoder
* URL Parser
* Cron Parser

---

## Adding a New Tool

1. Create a new feature directory.

```text
features/tools/my-tool/
```

2. Add a route.

```text
app/tools/my-tool/page.js
```

3. Register the tool.

```text
data/tools.js
```

4. Add validators, transformations, or schemas if required.

```text
lib/
```

5. Reuse the shared UI components.

6. Use `useTool()` whenever the tool matches the shared lifecycle.

---

## Running the Project

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Visit:

```text
http://localhost:3000
```

### Build for production

```bash
npm run build
```

### Start the production server

```bash
npm start
```

---

## Deployment

DevDeck is designed to deploy seamlessly on Vercel.

```bash
vercel
```

or connect the repository directly through the Vercel dashboard for automatic deployments.

---

## Roadmap

Planned additions include:

### Generator Tools

* Password Generator
* Nano ID Generator
* ULID Generator
* Random Data Generator

### Parser Tools

* User Agent Parser
* Color Parser
* SemVer Parser

Future enhancements may also include additional developer utilities while preserving the project's architecture and consistency.

---

## Contributing

Contributions are welcome.

When contributing:

* Follow the existing architecture.
* Reuse shared components where appropriate.
* Keep validation separate from transformation.
* Avoid unnecessary abstractions.
* Maintain consistency with existing tool patterns.

---

## License

This project is licensed under the MIT License.
