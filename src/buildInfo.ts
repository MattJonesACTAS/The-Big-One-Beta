// Whether the build number (for example "build 230") is shown on the welcome screen and at the bottom of the start screen.
// It is a developer aid: true in the testing copy, false in the live copy. Each copy of the app keeps its own version of this file,
// so it is never sent from one to the other (like vite.config.ts).
export const SHOW_BUILD_LABEL = true;

// Testing only: when true, the "App updated" page shows every time the app opens (even if already seen).
// Beta copy: true while testing the page. Alpha copy: always false.
export const ALWAYS_SHOW_WHATS_NEW = true;
