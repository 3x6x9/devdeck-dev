# 📌 DevDeck Session Memory

**Last Updated:**
2026-07-07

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
* strict separation of:

  * UI
  * validation
  * transformation
  * formatting
* reusable library layers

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

# 📄 Route Pattern (NEW STANDARD)

Every tool route now follows the same structure.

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

**No client logic belongs inside `page.js`.**

All interactive logic lives inside:

```text
features/tools/<tool>/<Tool>.jsx
```

This pattern should now be considered the project standard.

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

Uses Zod.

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

---

## ✅ URL Encoder (Tier 1)

Route:

```text
/tools/url-encoder
```

Raw input tool.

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

---

## ✅ JSON Formatter (Tier 2)

Route:

```text
/tools/json-formatter
```

Architecture:

Validation

```text
lib/validators/json.js
```

Formatting

```text
lib/formatting/json.js
```

Important optimization:

* JSON parsed only once
* formatting operates on validated object

This architecture is now considered the Tier 2 reference implementation.

---

## ✅ JWT Decoder (Tier 2)

**NEW**

Route:

```text
/tools/jwt-decoder
```

Architecture:

Validation

```text
lib/validators/jwt.js
```

Transformation

```text
lib/encoding/jwt.js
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

# 🧠 JWT Decoder Roadmap (Future Enhancements)

Do **NOT** implement immediately.

Potential v2 improvements:

### High Priority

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

---

Display token status:

* Valid
* Expired
* Expires in X minutes

---

Recognize common claims:

* iss
* sub
* aud
* exp
* nbf
* iat
* jti

---

Display algorithm badge

Example:

```text
HS256
```

or

```text
RS256
```

---

Possible future redesign:

Instead of one text block:

```text
Header
Payload
Signature
```

Render dedicated cards/sections.

---

Not planned for the decoder:

* JWT signing
* JWT generation
* Signature verification
* PEM parsing
* JWK support

Those belong in separate future tools.

---

# 🧠 Validation Architecture (FINAL)

## 🟢 Tier 1

Raw input

No validation

Examples:

* URL Encoder
* UUID Generator

Rules:

* optional maxLength
* no validators
* no Zod

---

## 🟡 Tier 2

Functional validation

Examples:

* JSON Formatter
* Base64
* Unix Time
* JWT Decoder
* URL Parser
* Hash Generator
* HTML Entity Decoder

Rules:

* validators/
* parsing
* try/catch
* structured return
* transformation happens afterwards

---

## 🔵 Tier 3

Structured validation

Examples:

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

formatting/
  json.js

validators/
  base64.js
  json.js
  jwt.js
  unixTime.js

schemas/
  qrCodeSchema.js
```

Responsibilities

encoding/

* pure transformations

formatting/

* formatting only

validators/

* parsing
* validation
* structured return

schemas/

* Zod only

---

# ⌨️ Keyboard Shortcut Standard (NEW)

Shared `ToolInput` now supports:

```jsx
onKeyDown
```

Every interactive tool can opt into keyboard shortcuts.

Current standard:

```text
Ctrl + Enter
```

or

```text
⌘ + Enter
```

Executes the primary tool action.

Future consideration:

```text
Escape
```

may clear the tool.

---

# 🎨 Shared UI System

Shared components:

```text
ToolInput
ToolActions
ToolError
ToolOutput
```

All new tools must use these.

No duplicated UI.

---

# ⚙️ Current UX State

Working well:

* shared UI consistency
* route consistency
* Tier architecture
* JWT Decoder architecture
* keyboard shortcuts
* ToolLayout
* registry-driven dashboard

Future refactors:

* extract clipboard hook
* improve ToolOutput for sectioned rendering
* Dashboard v2
* search
* category grouping
* badges

Clipboard extraction idea:

```text
hooks/
  useClipboard.js
```

Not a current priority.

---

# 🎯 Current Development Phase

Platform expansion.

Architecture is considered stable.

Priority is now:

* build more tools
* keep architecture consistent
* avoid unnecessary refactors

---

# 🚀 Recommended Next Tools

Priority order:

## 1. Hash Generator (Recommended Next)

Tier:

Tier 2

Suggested algorithms:

* MD5
* SHA-1
* SHA-256
* SHA-384
* SHA-512

Implementation:

Prefer Web Crypto API where available.

Architecture:

```text
validators/hash.js
encoding/hash.js
```

Shared UI.

---

## 2. UUID Generator

Tier:

Tier 1

Features:

* UUID v4
* generate multiple
* copy
* regenerate
* clear

Very quick implementation.

---

## 3. HTML Entity Encoder / Decoder

Tier 2

---

## 4. URL Parser

Tier 2

Possible output:

* protocol
* hostname
* pathname
* port
* search params
* hash

---

## 5. Cron Parser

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
* validation separated from transformation
* no duplicated UI
* no parsing inside formatting
* maintain Tier architecture
* keyboard shortcuts for action-based tools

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

Current completed tools:

* QR Code Generator
* Unix Time Converter
* URL Encoder
* Base64 Encoder
* JSON Formatter
* JWT Decoder

Recent additions:

* JWT Decoder implemented using:

  * `lib/validators/jwt.js`
  * `lib/encoding/jwt.js`
* `ToolInput` now supports `onKeyDown`
* Ctrl/⌘ + Enter executes the primary action
* Route pattern standardized (`page.js` renders feature component only)

Current focus:

Expand DevDeck with additional developer utilities while preserving the established architecture and consistency.

Recommended next tool:

1. Hash Generator (Tier 2)

Followed by:

2. UUID Generator (Tier 1)

Continue using the shared UI system and maintain strict separation between validation, transformation, formatting, and presentation.
# 📌 DevDeck Session Memory

**Last Updated:**
2026-07-07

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
* strict separation of:

  * UI
  * validation
  * transformation
  * formatting
* reusable library layers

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

# 📄 Route Pattern (NEW STANDARD)

Every tool route now follows the same structure.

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

**No client logic belongs inside `page.js`.**

All interactive logic lives inside:

```text
features/tools/<tool>/<Tool>.jsx
```

This pattern should now be considered the project standard.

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

Uses Zod.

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

---

## ✅ URL Encoder (Tier 1)

Route:

```text
/tools/url-encoder
```

Raw input tool.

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

---

## ✅ JSON Formatter (Tier 2)

Route:

```text
/tools/json-formatter
```

Architecture:

Validation

```text
lib/validators/json.js
```

Formatting

```text
lib/formatting/json.js
```

Important optimization:

* JSON parsed only once
* formatting operates on validated object

This architecture is now considered the Tier 2 reference implementation.

---

## ✅ JWT Decoder (Tier 2)

**NEW**

Route:

```text
/tools/jwt-decoder
```

Architecture:

Validation

```text
lib/validators/jwt.js
```

Transformation

```text
lib/encoding/jwt.js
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

# 🧠 JWT Decoder Roadmap (Future Enhancements)

Do **NOT** implement immediately.

Potential v2 improvements:

### High Priority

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

---

Display token status:

* Valid
* Expired
* Expires in X minutes

---

Recognize common claims:

* iss
* sub
* aud
* exp
* nbf
* iat
* jti

---

Display algorithm badge

Example:

```text
HS256
```

or

```text
RS256
```

---

Possible future redesign:

Instead of one text block:

```text
Header
Payload
Signature
```

Render dedicated cards/sections.

---

Not planned for the decoder:

* JWT signing
* JWT generation
* Signature verification
* PEM parsing
* JWK support

Those belong in separate future tools.

---

# 🧠 Validation Architecture (FINAL)

## 🟢 Tier 1

Raw input

No validation

Examples:

* URL Encoder
* UUID Generator

Rules:

* optional maxLength
* no validators
* no Zod

---

## 🟡 Tier 2

Functional validation

Examples:

* JSON Formatter
* Base64
* Unix Time
* JWT Decoder
* URL Parser
* Hash Generator
* HTML Entity Decoder

Rules:

* validators/
* parsing
* try/catch
* structured return
* transformation happens afterwards

---

## 🔵 Tier 3

Structured validation

Examples:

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

formatting/
  json.js

validators/
  base64.js
  json.js
  jwt.js
  unixTime.js

schemas/
  qrCodeSchema.js
```

Responsibilities

encoding/

* pure transformations

formatting/

* formatting only

validators/

* parsing
* validation
* structured return

schemas/

* Zod only

---

# ⌨️ Keyboard Shortcut Standard (NEW)

Shared `ToolInput` now supports:

```jsx
onKeyDown
```

Every interactive tool can opt into keyboard shortcuts.

Current standard:

```text
Ctrl + Enter
```

or

```text
⌘ + Enter
```

Executes the primary tool action.

Future consideration:

```text
Escape
```

may clear the tool.

---

# 🎨 Shared UI System

Shared components:

```text
ToolInput
ToolActions
ToolError
ToolOutput
```

All new tools must use these.

No duplicated UI.

---

# ⚙️ Current UX State

Working well:

* shared UI consistency
* route consistency
* Tier architecture
* JWT Decoder architecture
* keyboard shortcuts
* ToolLayout
* registry-driven dashboard

Future refactors:

* extract clipboard hook
* improve ToolOutput for sectioned rendering
* Dashboard v2
* search
* category grouping
* badges

Clipboard extraction idea:

```text
hooks/
  useClipboard.js
```

Not a current priority.

---

# 🎯 Current Development Phase

Platform expansion.

Architecture is considered stable.

Priority is now:

* build more tools
* keep architecture consistent
* avoid unnecessary refactors

---

# 🚀 Recommended Next Tools

Priority order:

## 1. Hash Generator (Recommended Next)

Tier:

Tier 2

Suggested algorithms:

* MD5
* SHA-1
* SHA-256
* SHA-384
* SHA-512

Implementation:

Prefer Web Crypto API where available.

Architecture:

```text
validators/hash.js
encoding/hash.js
```

Shared UI.

---

## 2. UUID Generator

Tier:

Tier 1

Features:

* UUID v4
* generate multiple
* copy
* regenerate
* clear

Very quick implementation.

---

## 3. HTML Entity Encoder / Decoder

Tier 2

---

## 4. URL Parser

Tier 2

Possible output:

* protocol
* hostname
* pathname
* port
* search params
* hash

---

## 5. Cron Parser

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
* validation separated from transformation
* no duplicated UI
* no parsing inside formatting
* maintain Tier architecture
* keyboard shortcuts for action-based tools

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

Current completed tools:

* QR Code Generator
* Unix Time Converter
* URL Encoder
* Base64 Encoder
* JSON Formatter
* JWT Decoder

Recent additions:

* JWT Decoder implemented using:

  * `lib/validators/jwt.js`
  * `lib/encoding/jwt.js`
* `ToolInput` now supports `onKeyDown`
* Ctrl/⌘ + Enter executes the primary action
* Route pattern standardized (`page.js` renders feature component only)

Current focus:

Expand DevDeck with additional developer utilities while preserving the established architecture and consistency.

Recommended next tool:

1. Hash Generator (Tier 2)

Followed by:

2. UUID Generator (Tier 1)

Continue using the shared UI system and maintain strict separation between validation, transformation, formatting, and presentation.
