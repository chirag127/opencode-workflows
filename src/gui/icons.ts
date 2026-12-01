// The plugin's own GUI icons (opencode 2.4+ `Plugin.define({ icons })`): artwork the app's catalog no
// longer has. `steer` is the former catalog icon `outline-steer` (removed in opencode 2.4, #64577),
// kept as an inline SVG document so it bundles under both Bun and Vite without a loader.

export const steer =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none">' +
  '<path d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68634 11.3137 2 8 2C4.68626 2 2 4.68634 2 8C2 11.3137 4.68626 14 8 14Z" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>' +
  '<path d="M8 3.86328V12.1391C10.2854 12.1391 12.1379 10.2863 12.1379 8.00121C12.1379 5.71608 10.2854 3.86328 8 3.86328Z" fill="currentColor"/>' +
  "</svg>"

/**
 * A run in progress: a faint ring with an arc that turns (SMIL, so the app can hold the first frame
 * when the user prefers reduced motion). Used for running runs in the composer pill's rows.
 */
export const running =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none">' +
  '<circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-opacity="0.3" stroke-width="1.5"/>' +
  '<path d="M8 2.5A5.5 5.5 0 0 1 13.5 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">' +
  '<animateTransform attributeName="transform" type="rotate" from="0 8 8" to="360 8 8" dur="1s" repeatCount="indefinite"/>' +
  "</path></svg>"
