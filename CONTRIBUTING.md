# Contributing

Thanks for helping! Issues and PRs can be written in English or Turkish.

## Setup

```bash
git clone https://github.com/omerfarukkzl/tr-dogrula.git
cd tr-dogrula
npm install
npm test
```

| Command | What it does |
|---|---|
| `npm test` | run the test suite |
| `npm run coverage` | tests with coverage (CI requires ≥95% lines) |
| `npm run typecheck` | strict TypeScript check |
| `npm run build` | build ESM + CJS into `dist/` |

## Adding a validator

1. Add `src/<name>.ts` exporting `validateX`, `isX` and, where it makes sense, `formatX` / `generateX`.
2. Return `ValidationResult` and reuse an existing `InvalidReason` before adding a new one.
3. Export it from `src/index.ts`.
4. Add `test/<name>.test.ts` with valid cases, one case per failure reason, and a source for the rule (regulation, standard, official page) in the PR description.
5. Document it in the README API table.

## Rules

- No runtime dependencies.
- Never commit real people's ID numbers, tax numbers, IBANs or phone numbers. Use the generators or well-known public test values.
- Keep PRs small and focused; one validator or fix per PR.
- Add a line to `CHANGELOG.md` under **Unreleased**.
