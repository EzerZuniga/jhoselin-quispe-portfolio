# Components

Shared components live here. Keep this layer framework-aware but domain-agnostic:

- `layout`: global page structure used by layouts or pages.
- `providers`: cross-cutting React context providers and hooks.
- `theme`: theme-specific UI and behavior.
- `ui`: reusable primitives and generic interface components.

Feature-specific components should stay inside `src/modules/<feature>/components`.
That keeps shared UI stable while allowing each module to evolve independently.
