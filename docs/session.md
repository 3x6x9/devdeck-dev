# 📌 DevDeck Session Memory

**Last Updated:**
2026-07-09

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

Current focus:

* expand platform capabilities
* keep implementations consistent
* avoid unnecessary abstractions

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

    qr-code-generator/
    unix-time-converter/
    url-encoder/
    base64-encoder/
    json-formatter/
    jwt-decoder/
    hash-generator/
    uuid-generator/
    html-entity-encoder/
    url-parser/
    cron-parser/
    filler-text-generator/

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
/tools/qr-code-generator
```

Complete.

Validation:

```text
lib/schemas/qrCodeSchema.js
```

Uses:

* Zod schema validation
* qrcode package

Not migrated to `useTool`.

Reason:

Custom state:

* generated image data URL
* loading state
* download behavior

---

## ✅ Unix Time Converter (Tier 2)

Route:

```text
/tools/unix-time-converter
```

Validation:

```text
lib/validators/unixTime.js
```

Not migrated to `useTool`.

Reason:

Custom conversion state and multiple modes.

---

## ✅ URL Encoder (Tier 1)

Route:

```text
/tools/url-encoder
```

Uses:

```text
hooks/useTool.js
```

Features:

* encodeURIComponent
* decodeURIComponent
* copy
* clear
* keyboard shortcuts

No dedicated validator.

Uses converter pattern:

```text
Encode
Decode
Clear
```

---

## ✅ Base64 Encoder (Tier 2)

Route:

```text
/tools/base64-encoder
```

Validation:

```text
lib/validators/base64.js
```

Transformation:

```text
lib/encoding/base64.js
```

Uses:

```text
hooks/useTool.js
```

Features:

* encode
* decode
* validation
* copy
* clear
* keyboard shortcuts

---

## ✅ JSON Formatter (Tier 2)

Route:

```text
/tools/json-formatter
```

Validation:

```text
lib/validators/json.js
```

Formatting:

```text
lib/formatting/json.js
```

Uses:

```text
hooks/useTool.js
```

Important:

* JSON parsed once
* formatting works on validated object

Reference Tier 2 implementation.

---

## ✅ JWT Decoder (Tier 2)

Route:

```text
/tools/jwt-decoder
```

Validation:

```text
lib/validators/jwt.js
```

Transformation:

```text
lib/encoding/jwt.js
```

Uses:

```text
hooks/useTool.js
```

Features:

* JWT validation
* Base64URL decoding
* header decoding
* payload decoding
* signature display
* formatted JSON output
* copy support
* clear support
* keyboard shortcuts
* shared UI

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

Complete for v1.

---

## ✅ Hash Generator (Tier 2)

Route:

```text
/tools/hash-generator
```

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

MD5 intentionally removed.

Tool-specific state:

```text
algorithm
```

remains inside component.

---

## ✅ UUID Generator (Tier 1)

Route:

```text
/tools/uuid-generator
```

Status:

Complete v1.

Architecture:

Transformation:

```text
lib/encoding/uuid.js
```

Uses:

```text
hooks/useTool.js
```

Features:

* generate UUID v4
* generate multiple UUIDs
* copy support
* clear support
* shared error handling
* shared output handling

Tool-specific state:

```text
count
```

UI pattern:

```text
Select quantity

Generate
Clear

ToolOutput
```

No:

* validators
* schemas
* formatting

Uses native:

```js
crypto.randomUUID()
```

## ✅ Filler Text Generator (Tier 1)

Route:

```text
/tools/filler-text-generator
````

Status:

Complete v1.

Architecture:

Transformation:

```text
lib/encoding/fillerText.js
```

Uses:

```text
hooks/useTool.js
```

Features:

* generate developer-themed filler text
* words mode
* sentences mode
* paragraphs mode
* adjustable generation amount
* copy support
* clear support
* shared error handling
* shared output handling

Tool-specific state:

```text
type
amount
```

UI pattern:

```text
Select type

Words
Sentences
Paragraphs


Select amount


Generate

Clear

ToolOutput
```

Generation modes:

```text
Words:
Generate a selected number of filler words.

Sentences:
Generate multiple developer-themed sentences.

Paragraphs:
Generate multiple placeholder paragraphs.
```

No:

* validators
* schemas
* formatting

Uses a custom developer-themed vocabulary instead of traditional Lorem Ipsum.

---

## ✅ HTML Entity Encoder (Tier 2)

Route:

```text
/tools/html-entity-encoder
```

Status:

Complete v1.

Architecture:

Validation:

```text
lib/validators/htmlEntity.js
```

Transformation:

```text
lib/encoding/htmlEntity.js
```

Uses:

```text
hooks/useTool.js
```

Features:

* encode HTML entities
* decode HTML entities
* copy
* clear
* keyboard shortcuts
* shared UI components

UI pattern:

```text
Encode
Decode
Clear
```

Similar to:

```text
URL Encoder
```

Transformation is pure JavaScript.

No DOM-based decoding.

---

## ✅ URL Parser (Tier 2)

Route:

```text
/tools/url-parser
````

Status:

Complete v1.

Architecture:

Validation:

```text
lib/validators/url.js
```

Transformation:

```text
lib/encoding/url.js
```

Uses:

```text
hooks/useTool.js
```

Features:

* URL validation
* URL parsing
* structured output
* copy support
* clear support
* keyboard shortcuts
* shared UI components

Output includes:

* protocol
* hostname
* port
* pathname
* search parameters
* hash

Pipeline:

```text
Input
 ↓
validateUrl()
 ↓
parseUrl()
 ↓
formatJson()
 ↓
ToolOutput
```

Uses native:

```text
URL API
```

Complete for v1.

---

## ✅ Cron Parser (Tier 2)

Route:

```text
/tools/cron-parser
```

Status:

Complete v1.

Architecture:

Validation:

```text
lib/validators/cron.js
```

Transformation:

```text
lib/encoding/cron.js
```

Formatting:

```text
lib/formatting/json.js
```

Uses:

```text
hooks/useTool.js
```

Features:

* cron expression validation
* five-field cron parsing
* structured output
* human-readable field explanations
* copy support
* clear support
* keyboard shortcuts
* shared UI components

Supported fields:

```text
minute
hour
dayOfMonth
month
dayOfWeek
```

Validation boundaries:

```text
minute:
0-59

hour:
0-23

dayOfMonth:
1-31

month:
1-12

dayOfWeek:
0-7
```

Supports:

* wildcard values
* ranges
* lists
* step values

Examples:

```text
* * * * *
```

Interpreted as:

```text
Every minute
```

Example:

```text
1 * * * 1-5
```

Produces:

```json
{
  "expression": "1 * * * 1-5",
  "fields": {
    "minute": "1",
    "hour": "*",
    "dayOfMonth": "*",
    "month": "*",
    "dayOfWeek": "1-5"
  },
  "details": {
    "minute": "At minute 1",
    "hour": "Every hour",
    "dayOfMonth": "Every day of the month",
    "month": "Every month",
    "dayOfWeek": "Monday through Friday"
  }
}
```

Important:

Current v1 does not calculate:

* next execution times
* timezone-specific schedules
* calendar previews

The parser only performs:

```text
validation
 ↓
field extraction
 ↓
human interpretation
```

Future v2 possibilities:

* next execution calculator
* timezone selector
* schedule preview
* cron aliases

---

# 🧠 Validation Architecture (FINAL)

## 🟢 Tier 1

Raw input or no input.

No validation.

Examples:

* URL Encoder
* UUID Generator
* Filler Text Generator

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
* JWT Decoder
* Hash Generator
* HTML Entity Encoder
* URL Parser 
* Cron Parser

Rules:

* validators/
* parsing
* try/catch
* structured return
* transformation afterwards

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
  uuid.js
  htmlEntity.js
  url.js
  cron.js
  fillerText.js

formatting/
  json.js

validators/
  base64.js
  json.js
  jwt.js
  unixTime.js
  hash.js
  htmlEntity.js
  url.js
  cron.js

schemas/
  qrCodeSchema.js
```

---

# 🪝 Shared Hook System

Location:

```text
hooks/useTool.js
```

Handles:

* input state
* output state
* error state
* copied state
* clipboard timeout
* clear behavior
* keyboard shortcuts

API:

```js
input
setInput

output
setOutput

error
setError

copied

resetStatus()
resetFeedback()

handleClear()
handleCopy()
handleKeyDown()
```

---

# ⌨️ Keyboard Shortcut Standard

Input-based tools:

```text
Ctrl + Enter
⌘ + Enter

→ primary action

Escape

→ clear
```

Generator tools without input:

* useTool lifecycle
* no forced ToolInput
* keyboard shortcut support can be added later at layout level if needed

---

# 🎨 Tool UX Patterns

Current proven patterns:

## Generator Tools

Example:

* UUID Generator
* Filler Text Generator

Keep the existing pattern unchanged:

```text
Options

Generate

Clear

Output
```

---

## Converter Tools

Example:

* URL Encoder
* HTML Entity Encoder

Pattern:

```text
Input

Encode
Decode
Clear

Output
```

---

## Formatter Tools

Example:

* JSON Formatter

Pattern:

```text
Input

Format
Minify
Clear

Output
```

---

## Parser Tools

Example:

* JWT Decoder
* URL Parser
* Cron Parser

Pattern:

```text
Input

Parse
Clear

Structured Output
```

---

# 🧠 JWT Decoder Roadmap

Future only.

Do not implement immediately.

Potential v2:

* readable timestamps
* token expiry status
* common claim recognition
* algorithm badge
* dedicated output cards

Not planned:

* signing
* generation
* verification
* PEM parsing
* JWK support

---

# 🎯 Current Development Phase

Platform expansion.

Architecture is stable.

Priority:

* build more tools
* preserve consistency
* avoid premature refactors
* extract abstractions only after repetition appears

---

# 🚀 Recommended Next Tools

Priority:

## 1. More generator tools

Examples:

* Password Generator
* Nano ID Generator
* ULID Generator
* Random Data Generator

---

## 2. More parser utilities

Examples:

* User Agent Parser
* Color Parser
* SemVer Parser

---

# 📌 Development Rules

Continue following:

* feature-first architecture
* page.js server-only
* client logic inside feature components
* Tool Registry is source of truth
* ToolLayout everywhere
* shared UI everywhere
* useTool for lifecycle behavior
* validation separated from transformation
* no duplicated UI
* no parsing inside formatting
* maintain Tier architecture
* keyboard shortcuts for action-based tools
* do not force custom tools into generic abstractions

---

# 📌 RESTART PROMPT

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

Completed tools:

* QR Code Generator
* Unix Time Converter
* URL Encoder
* Base64 Encoder
* JSON Formatter
* JWT Decoder
* Hash Generator
* UUID Generator
* HTML Entity Encoder
* URL Parser
* Cron Parser
* Filler Text Generator

Recent additions:

* URL Parser:

  * Tier 2
  * uses:

    * `lib/validators/url.js`
    * `lib/encoding/url.js`

  * parser-style UI pattern
  * uses native URL API
  * outputs structured URL components

* Cron Parser:

  * Tier 2
  * uses:

    * `lib/validators/cron.js`
    * `lib/encoding/cron.js`

  * parser-style UI pattern
  * validates five-field cron expressions
  * supports:
    * wildcards
    * ranges
    * lists
    * step values

  * output includes:

    * raw cron fields
    * GMT+0 context
    * human-readable field explanations

---

Current focus:

Continue expanding DevDeck with additional developer utilities while maintaining architecture consistency.

Recently added:

* Filler Text Generator:

  * Tier 1
  * uses:

    * `lib/encoding/fillerText.js`

  * generator-style UI pattern
  * supports:
    * words
    * sentences
    * paragraphs

  * uses:
    * `hooks/useTool.js`

  * generates developer-themed placeholder text instead of traditional Lorem Ipsum
