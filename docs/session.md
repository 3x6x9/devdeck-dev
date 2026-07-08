# 📌 DevDeck Session Memory

**Last Updated:**
2026-07-08

---

# 🚀 Project State Summary

DevDeck is evolving into a **multi-tool developer platform** built with:

* Next.js 16 (App Router)
* React 19
* JavaScript (no TypeScript)
* Tailwind CSS v4 (CSS-first theming via `@theme inline`)
* shadcn/ui
* Zod
* qrcode
* next-themes
* next/font

Deployment target:

* Vercel Hobby

---

# 🧱 Architecture Status

## Core System (STABLE)

The platform architecture is now considered stable.

Established principles:

* feature-first architecture
* App Router
* Tool Registry as the single source of truth
* shared ToolLayout
* shared tool UI components
* reusable hooks for shared tool behavior
* strict separation of:

  * UI
  * validation
  * transformation
  * formatting
  * shared interaction logic

The focus has shifted from architecture creation to architecture consistency.

---

# 📁 Overall Project Structure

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

    qr-code/
    unix-time/
    url-encoder/
    base64/
    json-formatter/
    jwt/
    hash-generator/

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
````

---

# 📄 Route Pattern (STANDARD)

Every tool route follows the same structure.

Example:

```text
app/tools/jwt-decoder/page.js
```

Contains only:

* metadata
* server component
* renders feature component

Example:

```jsx
import JwtDecoder from "@/features/tools/jwt/JwtDecoder";

export const metadata = {
  title: "...",
  description: "...",
};

export default function Page() {
  return <JwtDecoder />;
}
```

Rules:

* page.js remains a server component
* no client logic inside page.js
* no state inside page.js

All interactive logic belongs inside:

```text
features/tools/<tool>/<Tool>.jsx
```

---

# 🧰 Tool Registry

Location:

```text
data/tools.js
```

Remains the single source of truth.

Stores:

* id
* title
* description
* href
* category
* accent
* tags
* featured
* icon

All dashboard/tool discovery logic should use the registry.

---

# 🧰 Implemented Tools

---

## ✅ QR Code Generator (Tier 3)

Route:

```text
/tools/qr-code
```

Status:

Complete

Validation:

```text
lib/schemas/qrCodeSchema.js
```

Uses:

* Zod schema validation
* qrcode package

Note:

QR Code Generator is intentionally **not migrated to useTool**.

Reason:

The tool has custom state:

* generated image data URL
* loading state
* download behavior

It does not fit the generic text-output lifecycle.

---

## ✅ Unix Time Converter (Tier 2)

Route:

```text
/tools/unix-time
```

Validation:

```text
lib/validators/unixTime.js
```

Note:

Unix Time Converter is also intentionally not migrated to useTool.

Reason:

The tool has custom conversion state and multiple modes.

---

## ✅ URL Encoder (Tier 1)

Route:

```text
/tools/url-encoder
```

Status:

Complete

Architecture:

Uses:

```text
hooks/useTool.js
```

Features:

* encodeURIComponent
* decodeURIComponent
* copy support
* clear support
* keyboard shortcuts

No dedicated validator required.

---

## ✅ Base64 Encoder (Tier 2)

Route:

```text
/tools/base64
```

Validation:

```text
lib/validators/base64.js
```

Transformation:

```text
lib/encoding/base64.js
```

Architecture:

Uses:

```text
hooks/useTool.js
```

Features:

* encode
* decode
* validation
* copy support
* clear support
* keyboard shortcuts

---

## ✅ JSON Formatter (Tier 2)

Route:

```text
/tools/json-formatter
```

Architecture:

Validation:

```text
lib/validators/json.js
```

Formatting:

```text
lib/formatting/json.js
```

Architecture:

Uses:

```text
hooks/useTool.js
```

Important optimization:

* JSON parsed only once
* formatting operates on validated object

This remains the Tier 2 reference implementation.

---

## ✅ JWT Decoder (Tier 2)

Route:

```text
/tools/jwt-decoder
```

Architecture:

Validation:

```text
lib/validators/jwt.js
```

Transformation:

```text
lib/encoding/jwt.js
```

Architecture:

Uses:

```text
hooks/useTool.js
```

Current Features:

* JWT validation
* Base64URL decoding
* Header decoding
* Payload decoding
* Signature display
* formatted JSON output
* copy support
* clear action
* keyboard shortcut support
* shared UI components
* monospace output

Pipeline:

```text
Input
   ↓
parseJwt()
   ↓
decodeJwt()
   ↓
ToolOutput
```

Current Output:

```text
Header
------
{ ... }

Payload
-------
{ ... }

Signature
---------
xxxxxxxxxxxxxxxx
```

JWT Decoder is considered complete for v1.

---

## ✅ Hash Generator (Tier 2)

Route:

```text
/tools/hash-generator
```

Status:

Complete v1

Architecture:

Validation:

```text
lib/validators/hash.js
```

Transformation:

```text
lib/encoding/hash.js
```

Uses:

```text
hooks/useTool.js
```

Supported algorithms:

* SHA-1
* SHA-256
* SHA-384
* SHA-512

Implementation:

* Web Crypto API

Important:

MD5 was intentionally removed.

Tool-specific state:

```text
algorithm
```

remains inside the feature component.

Generic lifecycle state is handled by:

```text
hooks/useTool.js
```

---

# 🧠 JWT Decoder Roadmap (Future Enhancements)

Do NOT implement immediately.

Potential v2 improvements:

## High Priority

* human-readable `iat`
* human-readable `exp`
* human-readable `nbf`

Example:

```json
{
  "exp": 1750000000,
  "expReadable": "2025-06-15T08:30:00Z"
}
```

Display token status:

* Valid
* Expired
* Expires in X minutes

Recognize common claims:

* iss
* sub
* aud
* exp
* nbf
* iat
* jti

Display algorithm badge:

```text
HS256
```

or

```text
RS256
```

Possible redesign:

Instead of:

```text
Header
Payload
Signature
```

Use dedicated cards/sections.

Not planned:

* JWT signing
* JWT generation
* Signature verification
* PEM parsing
* JWK support

Those belong in separate tools.

---

# 🧠 Validation Architecture (FINAL)

## 🟢 Tier 1

Raw input.

No validation.

Examples:

* URL Encoder
* UUID Generator

Rules:

* optional maxLength
* no validators
* no Zod

---

## 🟡 Tier 2

Functional validation.

Examples:

* JSON Formatter
* Base64
* Unix Time
* JWT Decoder
* Hash Generator
* URL Parser
* HTML Entity Decoder

Rules:

* validators/
* parsing
* try/catch
* structured return
* transformation happens afterwards

---

## 🔵 Tier 3

Structured validation.

Example:

* QR Code Generator

Rules:

* Zod
* schemas/
* no schema logic inside UI

---

# 📁 Library Structure

Current:

```text
lib/

constants.js

encoding/
  base64.js
  jwt.js
  hash.js

formatting/
  json.js

validators/
  base64.js
  json.js
  jwt.js
  unixTime.js
  hash.js

schemas/
  qrCodeSchema.js
```

Responsibilities:

## encoding/

Pure transformations.

Examples:

* Base64 encoding
* JWT decoding
* hash generation

---

## formatting/

Formatting only.

Examples:

* JSON formatting
* JSON minification

---

## validators/

Responsible for:

* parsing
* validation
* structured returns

---

## schemas/

Zod schemas only.

---

# 🪝 Shared Hook System

Location:

```text
hooks/useTool.js
```

Purpose:

Centralize repeated tool behavior.

Handles:

* input state
* output state
* error state
* copied state
* clipboard timeout
* clear behavior
* keyboard shortcuts

---

## Current useTool API

State:

```js
input
setInput

output
setOutput

error
setError

copied
```

Helpers:

```js
resetStatus()
resetFeedback()

handleClear()
handleCopy()
handleKeyDown()
```

---

## resetStatus()

Clears only transient state:

```js
setError("");
setCopied(false);
```

Used when:

* running a new operation
* replacing output

Example:

```js
const handleGenerate = () => {
  resetStatus();
  setOutput(result);
};
```

---

## resetFeedback()

Clears:

```js
error
copied
output
```

Used when:

* input changes
* the existing output should disappear

---

## handleClear()

Full tool reset:

Clears:

* input
* output
* error
* copied
* copy timeout

---

## handleKeyDown()

Shared shortcut handling:

```text
Ctrl + Enter
⌘ + Enter

→ execute primary action


Escape

→ clear tool
```

---

# ⌨️ Keyboard Shortcut Standard

Shared `ToolInput` supports:

```jsx
onKeyDown
```

Every action-based tool should use:

```text
Ctrl + Enter
```

or

```text
⌘ + Enter
```

for the primary action.

Escape clears the tool through:

```text
useTool.handleClear()
```

---

# 🎨 Shared UI System

Shared components:

```text
ToolInput
ToolActions
ToolError
ToolOutput
```

All new text-based tools must use these.

No duplicated UI logic.

---

# ⚙️ Current UX State

Working well:

* shared UI consistency
* route consistency
* Tier architecture
* JWT Decoder architecture
* Hash Generator architecture
* useTool abstraction
* keyboard shortcuts
* ToolLayout
* registry-driven dashboard

Future refactors:

* improve ToolOutput for sectioned rendering
* Dashboard v2
* search
* category grouping
* badges

Potential future hook improvements:

* clipboard-specific hook extraction

Not currently needed because:

```text
useTool.js
```

handles the common lifecycle well.

---

# 🎯 Current Development Phase

Platform expansion.

Architecture is considered stable.

Priority:

* build more tools
* keep architecture consistent
* avoid unnecessary refactors
* extract abstractions only when repeated patterns are proven

---

# 🚀 Recommended Next Tools

Priority order:

## 1. UUID Generator

Tier:

Tier 1

Features:

* UUID v4
* generate multiple
* copy
* regenerate
* clear

Expected to use:

```text
hooks/useTool.js
```

---

## 2. HTML Entity Encoder / Decoder

Tier:

Tier 2

---

## 3. URL Parser

Tier:

Tier 2

Possible output:

* protocol
* hostname
* pathname
* port
* search params
* hash

---

## 4. Cron Parser

Tier:

Tier 2

Longer-term utility.

---

# 📌 Development Rules

Continue following these standards:

* feature-first architecture
* page.js is server-only
* client logic belongs in feature component
* Tool Registry is source of truth
* ToolLayout everywhere
* shared UI everywhere
* useTool for generic tool lifecycle behavior
* validation separated from transformation
* no duplicated UI
* no parsing inside formatting
* maintain Tier architecture
* keyboard shortcuts for action-based tools
* do not force custom tools into generic abstractions

---

# 📌 RESTART PROMPT (CRITICAL)

You are continuing the DevDeck project.

DevDeck is a Next.js 16 application using:

* React 19
* JavaScript
* Tailwind CSS v4
* shadcn/ui
* next-themes
* Zod

Architecture:

* feature-first
* Tool Registry (`data/tools.js`)
* ToolLayout
* shared UI components
* page.js is a server component
* all client logic lives inside feature components
* strict Tier 1 / Tier 2 / Tier 3 validation architecture
* shared lifecycle behavior handled by `hooks/useTool.js`

Current completed tools:

* QR Code Generator
* Unix Time Converter
* URL Encoder
* Base64 Encoder
* JSON Formatter
* JWT Decoder
* Hash Generator

Recent additions:

* JWT Decoder implemented using:

  * `lib/validators/jwt.js`
  * `lib/encoding/jwt.js`

* Hash Generator implemented using:

  * `lib/validators/hash.js`
  * `lib/encoding/hash.js`

* `ToolInput` supports `onKeyDown`

* `useTool.js` now centralizes:

  * clear
  * copy
  * keyboard shortcuts
  * shared tool state

* `resetStatus()` and `resetFeedback()` distinguish between:

  * clearing transient state
  * clearing output state

Current focus:

Expand DevDeck with additional developer utilities while preserving architecture consistency.

Recommended next tool:

1. UUID Generator (Tier 1)

Followed by:

2. HTML Entity Encoder / Decoder

3. URL Parser

Continue using the shared UI system and maintain strict separation between validation, transformation, formatting, presentation, and shared lifecycle logic.
