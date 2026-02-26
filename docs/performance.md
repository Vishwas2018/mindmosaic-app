# Performance Notes

## Bundle analysis (optional)
1. Install: `npm i -D rollup-plugin-visualizer`
2. Add to `vite.config.ts` build plugins conditionally.
3. Run `vite build` and open generated `stats.html`.

## Current checks
- `ExamPage` and `ResultsPage` are route-level lazy-loaded.
- Keep heavy exam UI out of initial route bundle.
