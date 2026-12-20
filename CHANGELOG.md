# Dune Chronicles — v5.1
Release date: 2026-12-20

## UX and accessibility
- Add keyboard focus containment to the mobile navigation drawer.
- Restore focus when the drawer is dismissed via backdrop or Escape.
- Move keyboard focus to the selected section after TOC navigation.
- Keep entity hover previews stable while pointer remains on the same reference.
- Synchronize lightbox aria-hidden state and label it from its visible caption and description.

## Content integrity
- Label Chani and Duncan entries as mixed book + film references.
- Map Golden Path to Leto II, not to the Scattering.
- Remove duplicate case-variant No-Ship matching.

## Reliability and distribution
- Add local cover-art fallback for failed Codex, popover, and lightbox images.
- Align Open Graph and Twitter descriptions around the 15,000-year scope and 30 illustrated Codex entries.

## Scope
Targeted v5 hardening; no framework, backend, analytics, or third-party runtime dependency.
- Fix four double-encoded `&amp;amp;` strings in responsive `data-label` attributes so mobile labels render a real ampersand.

# Dune Chronicles — v1.1
Release date: 2026-12-20

## Trust and canon
- Distinguish Frank Herbert's six original novels from the two expanded-universe sequels by Brian Herbert and Kevin J. Anderson.
- Preserve the existing two-ending-path metric; correct only the novel count.
- Replace the unsupported exact claim about “thousands of Duncan copies” with “multiple generations of Duncan ghola”.
- Replace the linear Atreides chart with a branching diagram that separates the Teg–Odrade and Siona–Duncan descendant lines.
- Label the Butlerian Jihad prologue as a blend of original-novel references and expanded-universe detail.
- Separate book AG chronology from the film's time jump; label 10,203 AG as book chronology.
- Add chapter-level source notes and a sourced Hayt film/book note.

## Reading experience
- Add three entry paths: just watched the film, explore the lore, and continue reading.
- Add a dismissible full-page spoiler notice.
- Add canon labels for original novels, expanded universe, film adaptation, and interpretation.
- Expand Codex from 15 to 25 terms and support Vietnamese / English alias search.

## Accessibility and performance
- Make lightbox triggers keyboard-operable.
- Restore focus when the mobile sidebar closes through its close button, backdrop, or Escape path.
- Add lightbox focus restoration and keyboard handling.
- Respect prefers-reduced-motion and lazy-load secondary images.

## Scope note
This release is a targeted enhancement, not a complete sentence-by-sentence canon audit. Source notes cite works rather than page numbers because pagination varies by edition.