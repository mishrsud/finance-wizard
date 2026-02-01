# AGENTS.md

## Discovery
- Stack: React 19 + TypeScript, Vite build/dev, Tailwind CSS (PostCSS), Vitest + Testing Library.
- Source layout: `src/App.tsx` entry UI, `src/components/` for UI components, `src/utils/` for logic, `src/types/` for shared types, `src/test/setup.ts` for test setup.
- Tooling: ESLint flat config in `eslint.config.js`, Prettier in `.prettierrc`, EditorConfig in `.editorconfig`.
- Scripts: `npm run dev`, `npm run build`, `npm run lint`, `npm run test`, `npm run preview`.
- Tests: unit tests live with code (example: `src/utils/loanCalculations.test.ts`) and use Vitest with jsdom.

## Conventions
1. Planning required: before any implementation, create a plan in the root `plans/` directory. Plan files must follow `plan-dd-MM-yyyy-##.md` (two-digit day, two-digit month, four-digit year, two-digit sequence). The plan must include:
   - A detailed implementation outline.
   - A checklist of tasks with progress updates recorded as work proceeds.
2. Definition of done: a task is complete only when there is a test proving the implementation works as intended.
