import { useEffect, useState } from 'react';
import {
  OWN_CLICK_TEXT,
  OwnClickActionSchema,
  OwnClickSettingsSchema,
  type OwnClickAction,
  type OwnClickSettings,
  type SessionInfo,
  type Workspace,
} from '@creator/contracts';
import { api, message, when } from './oversight.js';
import { Status, useLoad } from './ui.js';
import { Explain, useSectionState } from './explain.js';

// ADR-0143 (Jordan, November 28): "Approve with my own click". For each action listed, the
// owner pressing its button is that action's one approval, instead of a second "Approve once".

/** Sent on `window` after the settings change, so the Build page reads them again. */
export const OWN_CLICK_CHANGED = 'creator:own-click-changed';

const ACTIONS = OwnClickActionSchema.options;

/** The workspace's own-click settings, read again when they change; null until read. */
export function useOwnClick(base: string): OwnClickSettings | null {
  const [v, setV] = useState<OwnClickSettings | null>(null);
  useEffect(() => {
    let live = true;
    // Review N-1 of #273: when reads overlap, only the one started last sets what is shown.
    let latest = 0;
    const read = () => {
      const seq = ++latest;
      void api(OwnClickSettingsSchema, `${base}/own-click-settings`)
        .then((s) => live && seq === latest && setV(s))
        .catch(() => live && seq === latest && setV(null));
    };
    read();
    // Codex review U03: a change saved in another tab shows when the owner comes back here.
    window.addEventListener(OWN_CLICK_CHANGED, read);
    window.addEventListener('focus', read);
    return () => {
      live = false;
      window.removeEventListener(OWN_CLICK_CHANGED, read);
      window.removeEventListener('focus', read);
    };
  }, [base]);
  return v;
}

export function ownClickState(actions: readonly OwnClickAction[]): string {
  return actions.length === 0
    ? 'Off: every action asks under Approve'
    : `On for ${actions.map((a) => OWN_CLICK_TEXT[a].label).join(', ')}`;
}

export function OwnClickPanel({
  session,
  workspace,
}: {
  session: SessionInfo;
  workspace: Workspace;
}) {
  const base = `workspaces/${workspace.id}`;
  const ctx = useLoad(
    () => api(OwnClickSettingsSchema, `${base}/own-click-settings`),
    [workspace.id],
  );
  const s = ctx.data;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useSectionState(s ? ownClickState(s.actions) : null);

  async function save(actions: OwnClickAction[]) {
    if (!s) return;
    setBusy(true);
    setError('');
    try {
      await api(OwnClickSettingsSchema, `${base}/own-click-settings`, {
        csrf: session.csrf_token,
        body: { expected_version: s.version, actions },
      });
      window.dispatchEvent(new Event(OWN_CLICK_CHANGED));
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
      ctx.refresh();
    }
  }

  return (
    <div>
      <Explain short="Let your own click on a button be its approval. Off by default.">
        When you press the button for an action listed here, that press is the
        action’s one approval: it goes ahead at once instead of stopping for a
        second “Approve once”. The approval is recorded as yours, naming this
        setting. It never applies to an autopilot or routine approvals, a
        humility, assumption or ethics question still stops for you, and no
        budget, cap or spending ceiling changes.
      </Explain>
      <Status
        loading={ctx.loading}
        error={ctx.error}
        stale={ctx.stale}
        retry={ctx.reload}
      >
        {s && (
          <>
            {ACTIONS.map((a) => (
              <label key={a} className="routine-choice">
                <input
                  type="checkbox"
                  disabled={!s.can_change || busy}
                  checked={s.actions.includes(a)}
                  onChange={(e) =>
                    void save(
                      e.target.checked
                        ? [...s.actions, a]
                        : s.actions.filter((x) => x !== a),
                    )
                  }
                />
                <span>
                  <strong>{OWN_CLICK_TEXT[a].label}</strong>{' '}
                  <small>{OWN_CLICK_TEXT[a].text}</small>
                </span>
              </label>
            ))}
            <p className="small" aria-live="polite">
              {ownClickState(s.actions)}.
              {s.updated_at ? ` Last changed ${when(s.updated_at)}.` : ''}
              {!s.can_change
                ? ' Only the workspace owner can change this.'
                : ''}
            </p>
          </>
        )}
      </Status>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
