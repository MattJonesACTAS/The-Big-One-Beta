/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Treatment {
  name: string;
  elapsed: number;
  round: number;
  clock: string;
  clockSeconds: string;
  prior?: boolean;
  loggedAt?: number;
  timeUnknown?: boolean;
  customDose?: boolean;
  edited?: boolean;
}

// What the crew types on the Handover page. Kept with the open case only: cleared when the case is
// closed, and never saved with a previous case or printed in the PDF.
export interface HandoverFields {
  airway: string;           // what the crew say the airway is ('ETT' | 'LMA' | 'FONA' | 'OPA' | 'NPA' | 'None'); '' = what the Tx log says. Never changes the Tx log.
  accessIv: string;         // how many IVs, '0'-'4'; '' = what the Tx log says
  accessIo: string;
  latestRhythm: string;     // Arrest – Timers: the most recent rhythm (that mode doesn't record rhythms, so the crew say it)
  weightFor: string;        // Arrest – Timers (which records no weight): the age ('6|Years') a child's weight was confirmed for. Only a child's weight is read out.
  causeWhy: string;         // Arrest / ROSC: why the crew think that was the cause (optional, read out after the cause)
  radialPulse: string;      // 'Present' | 'Absent' | '': the primary survey's circulation (the HR and BP numbers are said once, in the vital signs)
  phea: string;             // 'Yes' | 'No' | '': was pre-hospital emergency anaesthesia performed (asked when an ETT is in); '' = what the Tx log suggests
  delivered: string;        // 'Yes' once the handover has been read out to the end (the tutorial waits for this)
  pertinentEvents: string;  // General handover: what happened before we arrived (free text, read second)
  otherMeds: string;        // Arrest – Timers: other medications given (adrenaline and amiodarone are counted from the timers)
  otherTx: string;          // Arrest – Timers: what else was given or done (that mode doesn't record it), one item per line
  gcsE: string;             // GCS eye, verbal and motor (the total is kept in the vital signs, so the VSS tab and the handover share it)
  gcsV: string;
  gcsM: string;         // how many IOs, '0'-'4'; '' = what the Tx log says
  unknowns: string;         // comma-separated list of the things marked Unknown (e.g. 'gcs,hr,bp,history')
  ageUnknown: string;       // 'Yes' when the age isn't known
  age?: string;             // digits only; the unit is separate. Not set until the crew types or clears it, so a paediatric age from setup shows until then
  ageUnit?: string;         // 'Years' | 'Months'; not set until chosen (then Years, or the paediatric age's own unit)
  gender: string;           // 'Male' | 'Female' | 'Other' | ''
  genderOther: string;
  breathing: string;        // 'Yes' | 'No' | 'Unknown' | '' (ROSC: are they breathing on their own? The rate is the VSS tab's RR intrinsic)
  ventilation: string;      // 'Yes' | 'No' | '' (ROSC: are we giving ventilations? The rate is the VSS tab's RR total: their breaths and ours together)
  witnessed: string;        // 'Yes' | 'No' | 'Unknown' | ''
  bystanderCpr: string;     // 'Yes' | 'No' | 'Unknown' | ''
  arrestStart: string;      // 'Before' (we arrived) | 'During' (the case) | ''
  startedBefore: string;    // how long before we arrived: 'Under 5 min' | '5–10 min' | '10–15 min' | '15–20 min' | 'Over 20 min' | 'Unknown' | ''
  firstRhythm: string;      // asked when shocks or disarms were entered at setup: 'VF' | 'pVT' | 'Asystole' | 'PEA' | 'Unknown' | ''
  suspectedCause: string;
  // AMBO: useful if there's time, kept apart from IMIST
  allergies: string;        // 'NKA' | 'Unknown' | 'Other' | ''
  allergiesOther: string;
  medications: string;
  background: string;
  otherInfo: string;
  donePages?: string;       // the setup pages the crew have clicked through with Next (comma separated): what's prefilled (a vital sign could be old) still has to be confirmed
  startedMode?: string;     // 'General' | 'ROSC' | 'Arrest': the mode the app was in when the crew last answered something in the handover. If the app has since moved between modes, Review (Still to fill) opens first.
}

export interface AppState {
  running: boolean;
  reversiblesChecklistOpened: boolean;
  caseOpenedAt: number | null;
  ratesV?: number;          // 2 once the respiratory rates are RR intrinsic and RR total (older saved cases are converted when they are loaded)
  caseClosedAt: number | null;
  // Tx log only: the popup suggesting the arrest mode has been shown for this case (it is shown once)
  arrestModeSuggested?: boolean;
  // The case has run on the monitor's elapsed time (it started in a timer mode): the handover counts from it, even after a switch to Tx log only
  timerModeUsed?: boolean;
  startTime: number | null;
  pausedTime: number;
  elapsedSeconds: number;
  rhythmCheckTarget: number;
  rhythmCheckPaused: boolean;
  rhythmCheckOvertime: number;
  // Set while a rhythm check has been delayed: the elapsed second the check
  // fell due. The central ring shows how far overdue it is and the rhythm
  // check timer is held until the check is actually done. null/absent = not
  // delayed.
  rhythmCheckDelayedAt?: number | null;
  frozenCountdown?: number;
  cprRound: number;
  adrenalineWipedAt: number | null;
  amiodaroneWipedAt: number | null;
  treatments: Treatment[];
  currentOverlay: string | null;
  catchupElapsed: number;
  startClockTime: number | null;
  patientWeight: number | null;
  patientType: 'adult' | 'paed' | null;
  patientAge: string | null;
  infusionDoses: Record<string, string>;
  infusionUnits?: Record<string, string>;   // 'mg' | 'mcg' chosen for an infusion's total on the Pharma summary; blank = the drug's usual unit
  reversiblesChecked: string[];
  roscChecked: string[];
  pheaChecked: string[];
  isROSCMode: boolean;
  timingMode: 'elapsed' | 'log' | 'minimal' | null;
  // True once the monitor's elapsed time has been entered during this case (when it started in a
  // timer mode, or a Recalibrate step was confirmed). The case clock keeps running in Tx log only, so
  // it stays valid there. Absent on cases saved before this existed.
  elapsedCalibrated?: boolean;
  rhythmInterval: 'evens' | 'odds' | 'half-evens' | 'half-odds' | null;
  // When a timer-fired rhythm check popup is showing and not yet answered, the elapsed time
  // it was due at. Saved so that after an app restart the app still knows the popup was
  // unanswered (see the tick in App.tsx). Absent/null otherwise.
  pendingRhythmCheckDueAt?: number | null;
  handover?: HandoverFields;
  vitals: {
    hr: string; rr: string; gcs: string; rrt?: string;      // rr is the patient's own breathing rate (RR intrinsic); rrt is every breath a minute, theirs and ours (RR total; blank when we aren't ventilating)
    bpSys: string; bpDia: string; spo2: string;
    etco2: string; bgl: string; temp: string; lactate?: string;
    ecgR?: string; ecgT?: string; ecgE?: string; ecgB?: string; ecgI?: string; ecgMore?: string;     // the ECG: rhythm, a typed rhythm (Other), ectopics, block, ischaemic changes; ecgMore: the handover's 'Other findings' grid is open
  };
}

export type OverlayType = 'reversibles' | 'rosc' | 'phea' | 'summary' | 'treatment' | 'caseSummary' | 'tutorial' | 'vitals';

export interface Vitals {
  hr: string;
  rr: string;
  rrt?: string;
  gcs: string;
  bpSys: string;
  bpDia: string;
  spo2: string;
  etco2: string;
  bgl: string;
  temp: string;
  lactate?: string;
  ecgR?: string;
  ecgT?: string;
  ecgE?: string;
  ecgB?: string;
  ecgI?: string;
  ecgMore?: string;
}
