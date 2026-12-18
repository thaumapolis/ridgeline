/*
 * types.d.ts -- the one name this page adds to `window`, typed from the object
 * that adds it.
 *
 * `startApp` returns the harness, so `ReturnType` derives the seam from the
 * game itself: add a method to `hooks` and the type follows, and a browser test
 * that calls something the page does not build is a compile finding rather than
 * a `TypeError` at the far end of a golden run.
 *
 * A declaration file rather than a cast at the assignment, because the artifact
 * guarantee greps the built page for `window.ridgeline` -- the seam the browser
 * tests drive -- and a type assertion rewrites that very text into
 * `(window).ridgeline`, which bundles, runs and reads the same while failing the
 * check. The statement stays what the artifact says it is.
 *
 * No runtime code lives here, and none can: a declaration file is erased, and
 * `tools/build.mjs` bundles from `src/app.js`, which never imports this path.
 */

interface Window {
  ridgeline: ReturnType<typeof import("./app.js").startApp>;
}
