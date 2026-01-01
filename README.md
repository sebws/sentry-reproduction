After installing, run `pnpm repro` to run `wrangler` with two worker configs.

Worker B only exists to be a secondary config for the wrangler command and has nothing relevant in it.

Worker A is where things happen. It wraps a worker with `Sentry.withSentry` and calls `console.log`.
Calling `console.log` triggers the bug, in which `wrangler` and Sentry's console instrumentation seem
to clash. `wrangler` instruments the console to prefix logs from a worker with their name. The result
is `[wrangler:error] RangeError: Maximum call stack size exceeded` with a giant stack of
`@sentry/core/src/instrument/console.ts:39:14`.
