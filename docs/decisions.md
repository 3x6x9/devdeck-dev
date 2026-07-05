# Architecture Decision Records

## ADR-001

### Title

Feature-oriented architecture

### Status

Accepted

### Decision

The project uses a feature-first structure.

### Reason

Each utility owns its own implementation while shared components remain reusable.

This makes the application easier to extend as more tools are added.

---

## ADR-002

### Title

Single Tool Registry

### Status

Accepted

### Decision

All tools are defined in one registry.

### Reason

The registry powers:

- Dashboard
- Navigation
- Search
- Categories
- Future sitemap
- Related tools

This provides a single source of truth.

---

## ADR-003

### Title

Security First

### Status

Accepted

### Decision

Every user input is validated.

### Reason

Security should not be added later.

Validation and safe rendering are part of every feature from the beginning.
