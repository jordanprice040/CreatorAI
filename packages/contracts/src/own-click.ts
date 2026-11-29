import { z, id, counter, timestamp } from './primitives.js';

// ADR-0143 (Jordan, November 28): "Approve with my own click". For the action types the owner
// lists here, the owner pressing the button for that exact action (Start build) is the one
// approval it needs: the studio records the approve-once answer for the owner in the same
// request, instead of stopping for a second approval under Approve. It never applies to an
// autopilot, a routine policy, a tester or a value question (a humility, assumption or ethics
// concern still stops), and it never raises a budget, a cap or the runtime ceiling.

/** The actions this setting can cover. Start build is the first; others join one by one. */
export const OwnClickActionSchema = z.enum(['product.commit_build']);
export type OwnClickAction = z.infer<typeof OwnClickActionSchema>;

export const OwnClickSettingsSchema = z.strictObject({
  workspace_id: id,
  /** The actions whose own click is their approval. Empty (the default): every one asks. */
  actions: z.array(OwnClickActionSchema),
  /** 0 until the owner first saves. */
  version: counter,
  updated_by: id.nullable(),
  updated_at: timestamp.nullable(),
  /** Whether the reader may change them (the owner, signed in as a person). */
  can_change: z.boolean(),
});
export type OwnClickSettings = z.infer<typeof OwnClickSettingsSchema>;

export const SaveOwnClickSettingsRequestSchema = z.strictObject({
  /** The version the owner saw (0 before the first save). */
  expected_version: counter,
  actions: z.array(OwnClickActionSchema).max(20),
});

export const OWN_CLICK_TEXT: Record<
  OwnClickAction,
  { label: string; button: string; text: string }
> = {
  'product.commit_build': {
    label: 'Start build',
    button: 'Start build',
    text: 'Pressing Start build on the Build page approves that one build, with the limits the form shows, so it starts at once instead of stopping for “Approve once”. The approval is recorded as yours under Monitor › Approvals. A humility, assumption or ethics concern still stops for you, the build’s caps and budget checks still apply, and an autopilot never uses this.',
  },
};

/**
 * ADR-0143 (Codex review U03): the settings version a page sends as the owner's own-click
 * consent for `action`, or null to send none. Only when the page read the settings and they
 * cover the action, so the page said pressing the button is the approval. A failed read
 * (null) sends no consent, and the server refuses a version that is no longer current.
 */
export function ownClickConsent(
  settings: Pick<OwnClickSettings, 'actions' | 'version'> | null,
  action: OwnClickAction,
): number | null {
  return settings && settings.version > 0 && settings.actions.includes(action)
    ? settings.version
    : null;
}

/** The note recorded on the approval the studio makes for the owner's own click. */
export function ownClickRationale(action: OwnClickAction, version: number) {
  return `Approved by your own click on ${OWN_CLICK_TEXT[action].button}, with the setting “Approve with my own click” (settings version ${version}, ADR-0143).`;
}
