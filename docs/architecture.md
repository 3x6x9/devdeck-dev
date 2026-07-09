# DevDeck Architecture

## Vision

DevDeck is a collection of modern developer utilities built with Next.js.

The project is designed to be:

- Fast
- Private
- Free
- Accessible
- Secure
- Minimal in distraction
- Easy to extend

Every new utility should feel like a natural addition to the platform rather than a separate application.

---

## Tech Stack

- Next.js 16 (App Router)
- React 19
- JavaScript
- Tailwind CSS v4
- shadcn/ui
- Motion
- Zod
- Vercel

---

## Folder Structure

```text
app/
components/
features/
lib/
data/
docs/
public/
```

### app/

Contains routes only.

Examples:

- `/`
- `/tools/qr-code-generator`
- `/tools/unix-time-converter`

No reusable business logic should live here.

---

### features/

Each feature owns its own implementation.

Example:

```text
features/
    dashboard/
    qr-code-generator/
    unix-time-converter/
```

A feature may contain:

- components
- hooks
- helper functions
- constants

---

### components/

Reusable UI shared across multiple features.

Examples:

- Navbar
- Footer
- Dashboard-specific cards live under `features/dashboard/`
- ThemeToggle

---

### components/ui/

Contains shadcn/ui components and shared UI primitives.

---

### lib/

Shared utilities.

Examples:

- validation
- security
- hooks
- helper functions

---

### data/

Application data.

Initially this contains the Tool Registry.

---

## Principles

### Feature First

Related code stays together.

### Reusable UI

Only shared components belong in `components/`.

### Data Driven

The dashboard is generated from a single Tool Registry.

### Security by Default

Every feature validates user input.

No unsafe HTML rendering.

No unnecessary third-party services.

### Incremental Growth

The application should always remain deployable.
