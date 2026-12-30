// The app's version number and the "What's New" notes, in one place.
//
// EACH RELEASE:
//   1. Change APP_VERSION below.
//   2. Add an entry at the TOP of RELEASE_NOTES with that same version number.
// The version number is what triggers the What's New page: after an update, the app
// compares APP_VERSION with the last version this phone showed notes for, and if it
// is newer the page is shown once, on the welcome screen. A version with no notes
// entry shows no page.

export const APP_VERSION = 'v1.6';

// Remembers the last version whose notes were shown (so they're only shown once)
export const LAST_SEEN_VERSION_KEY = 'theBigOneLastSeenVersion';

export interface ReleaseNote {
  version: string;
  items: string[];
}

// Newest first
export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: 'v1.6',
    items: [
      "Handover: the app can now guide you through constructing a resus handover for your case",
      "VSS: ECG and lactate added",
      "User experience: numerous efficiencies added",
      "Modes: improved delineation between different modes and their functions",
      "Tutorial: each mode now has its own tutorial",
    ],
  },
  {
    version: 'v1.5',
    items: [
      "The app modes are renamed and grouped under 'Cardiac arrest' and 'General': 'Arrest – Timers', 'Arrest – Timers + Tx log' and 'General – Tx log only'",
      "'Arrest – Timers' is now fixed for the whole case: it can't be switched to, or from, a mode with a Tx log once the case has started, so the record stays complete",
      "New app mode 'Arrest – Timers' added as a simpler alternative version",
      "Significant update to the tutorial, which now walks you through all three mode types separately",
      "'Delay rhythm check' button added",
      "Clearer differentiation between adrenaline and amiodarone timers to reduce confusion",
      "Screen now stays on if app is open",
    ],
  },
];

// Which notes (if any) to show now.
//   lastSeen     the last version whose notes were shown on this phone, or null
//   hadPriorUse  this phone has used the app before (the disclaimer was accepted)
// - Already seen this version: nothing.
// - A brand-new install: nothing (the notes are about changes, and there's nothing to change from).
// - An existing user from before notes existed (no record, but has used the app): this version's notes.
// - Otherwise: every entry newer than the last one seen (up to `max`), newest first.
export function pendingReleaseNotes(
  lastSeen: string | null,
  hadPriorUse: boolean,
  notes: ReleaseNote[] = RELEASE_NOTES,
  current: string = APP_VERSION,
  max = 5,
): ReleaseNote[] {
  if (lastSeen === current) return [];
  if (lastSeen == null) return hadPriorUse && notes[0]?.version === current ? [notes[0]] : [];
  const i = notes.findIndex(n => n.version === lastSeen);
  const newer = i === -1 ? notes : notes.slice(0, i);
  return newer.slice(0, max);
}
