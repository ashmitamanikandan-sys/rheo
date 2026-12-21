# rheo. Architecture Notes

- **Stack:** React 18 + TypeScript (strict) + Vite 5 + React Router (`HashRouter` for local/static resilience) + KaTeX (bundled offline) + `@fontsource/*` (Michroma, Inter, IBM Plex Mono bundled offline) + `pdfjs-dist` (local PDF rendering) + `fuse.js` (local search) + `idb` (IndexedDB + localStorage fallback).
- **Zero Paid/Cloud Runtime:** No backend server, no model APIs, no telemetry. `AskChatGPTBox` builds a reviewable plain-text context prompt locally and copies to clipboard or opens `https://chatgpt.com/` only on explicit user click.
- **Content Schema:** All lessons, scenes, derivations, formulas, and MCQs are validated at build time via `scripts/validate-content.ts` and `src/engine/validation/schema.ts`.
- **Adding a Chapter 1 Batch:**
  1. Author lesson file in `src/data/chapters/ch1/lessons/`.
  2. Add scenes in `src/data/chapters/ch1/scenes.ts` and renderers in `src/components/visualization/scenes/ch1Scenes.tsx`.
  3. Add MCQs in `questions.ts`, formulas in `formulas.ts`, units in `units.ts`, flashcards in `flashcards.ts`, memory cues in `memory.ts`.
  4. Export in `src/data/chapters/ch1/index.ts` and attach `lessonId` + `status: 'complete'` in `src/data/curriculum.ts`.
