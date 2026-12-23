// Type stub for the synthetic event builders in events.mjs.
//
// `src/dev/repl.ts` imports events.mjs as an untyped namespace. tsconfig.json
// sets `allowJs` (so src/secret-detectors.js is emitted to dist), and without
// this stub tsc would pick up events.mjs as a source file and try to emit it
// outside rootDir. TypeScript resolves this declaration before the .mjs.
declare const builders: Record<string, unknown>;
export = builders;
