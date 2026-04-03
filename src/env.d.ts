// Type aliases for fetch API types.
// These are declared as ambient globals here (no imports, so top-level
// declarations in a .d.ts file are global) to avoid conflicts with the
// `declare global` re-exports from undici that caused duplicate identifier
// errors with @types/node >= 18.x, while still making the types available
// for use throughout the codebase.

type HeadersInit = Headers | string[][] | Record<string, string>;
