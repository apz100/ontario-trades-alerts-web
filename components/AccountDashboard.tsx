"use client";

import { useState } from "react";
import Link from "next/link";
import { REGION_OPTIONS, TRADE_OPTIONS } from "@/lib/tenders";
import type { Profile, SavedSearch } from "@/lib/members";
import { MAX_SAVED_SEARCHES } from "@/lib/members";

type SearchDraft = {
  name: string;
  trades: string[];
  regions: string[];
  alert_enabled: boolean;
  alert_days: number;
};

const EMPTY_DRAFT: SearchDraft = {
  name: "",
  trades: [],
  regions: [],
  alert_enabled: true,
  alert_days: 3,
};

function toggle(list: string[], value: string): string[] {
  return list.includes(value)
    ? list.filter((v) => v !== value)
    : [...list, value];
}

function SearchForm({
  initial,
  onCancel,
  onSave,
  saving,
}: {
  initial: SearchDraft;
  onCancel?: () => void;
  onSave: (draft: SearchDraft) => Promise<void>;
  saving: boolean;
}) {
  const [draft, setDraft] = useState<SearchDraft>(initial);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.name.trim()) {
      setError("Give the search a name — e.g. “Ottawa roofing”.");
      return;
    }
    setError("");
    await onSave({ ...draft, name: draft.name.trim() });
  }

  return (
    <form className="search-form" onSubmit={submit}>
      <div className="form-field">
        <label htmlFor="search-name">Name</label>
        <input
          id="search-name"
          type="text"
          value={draft.name}
          maxLength={80}
          placeholder="e.g. Ottawa roofing"
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
        />
      </div>
      <fieldset className="check-group">
        <legend>Trades (leave empty for all trades)</legend>
        <div className="check-grid">
          {TRADE_OPTIONS.map((t) => (
            <label className="check-item" key={t}>
              <input
                type="checkbox"
                checked={draft.trades.includes(t)}
                onChange={() =>
                  setDraft({ ...draft, trades: toggle(draft.trades, t) })
                }
              />
              {t}
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset className="check-group">
        <legend>Regions (leave empty for all regions)</legend>
        <div className="check-grid">
          {REGION_OPTIONS.map((r) => (
            <label className="check-item" key={r}>
              <input
                type="checkbox"
                checked={draft.regions.includes(r)}
                onChange={() =>
                  setDraft({ ...draft, regions: toggle(draft.regions, r) })
                }
              />
              {r}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="form-row">
        <label className="check-item">
          <input
            type="checkbox"
            checked={draft.alert_enabled}
            onChange={(e) =>
              setDraft({ ...draft, alert_enabled: e.target.checked })
            }
          />
          Email me when a match is closing soon
        </label>
        <label className="form-field form-field-inline">
          Closing within
          <input
            type="number"
            min={1}
            max={14}
            value={draft.alert_days}
            onChange={(e) =>
              setDraft({
                ...draft,
                alert_days: Math.max(
                  1,
                  Math.min(14, Number(e.target.value) || 3),
                ),
              })
            }
          />
          days
        </label>
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="form-row">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={saving}
        >
          {saving ? "Saving…" : "Save search"}
        </button>
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={saving}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default function AccountDashboard({
  profile,
  initialSearches,
  prefilled,
}: {
  profile: Profile;
  initialSearches: SavedSearch[];
  prefilled: boolean;
}) {
  const [searches, setSearches] = useState<SavedSearch[]>(initialSearches);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [notice, setNotice] = useState(
    prefilled
      ? "We started you off with one search, built from the trade and region choices on your signup — edit it below, or add up to 4 more."
      : "",
  );
  const [businessName, setBusinessName] = useState(
    profile.business_name ?? "",
  );
  const [emailAlerts, setEmailAlerts] = useState(profile.email_alerts);
  const [prefsSaving, setPrefsSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncResult, setSyncResult] = useState("");

  const atCap = searches.length >= MAX_SAVED_SEARCHES;

  async function saveProfile(patch: {
    business_name?: string | null;
    email_alerts?: boolean;
  }) {
    setPrefsSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (!res.ok) throw new Error("save failed");
      setNotice("Preferences saved.");
    } catch {
      setNotice("Couldn't save — please try again.");
    } finally {
      setPrefsSaving(false);
    }
  }

  async function createSearch(draft: SearchDraft) {
    setSaving(true);
    try {
      const res = await fetch("/api/saved-searches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(body?.error ?? "save failed");
      }
      const row = (await res.json()) as SavedSearch;
      setSearches((prev) => [...prev, row]);
      setCreating(false);
      setNotice(`Saved “${row.name}”.`);
    } catch (err) {
      setNotice(
        err instanceof Error ? err.message : "Couldn't save the search.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function updateSearch(id: string, draft: SearchDraft) {
    setSaving(true);
    try {
      const res = await fetch(`/api/saved-searches/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draft),
      });
      if (!res.ok) throw new Error("save failed");
      const row = (await res.json()) as SavedSearch;
      setSearches((prev) => prev.map((s) => (s.id === id ? row : s)));
      setEditingId(null);
      setNotice(`Updated “${row.name}”.`);
    } catch {
      setNotice("Couldn't save the search — please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteSearch(id: string) {
    const res = await fetch(`/api/saved-searches/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      setNotice("Couldn't delete the search — please try again.");
      return;
    }
    setSearches((prev) => prev.filter((s) => s.id !== id));
    setConfirmDeleteId(null);
    setNotice("Search deleted.");
  }

  async function syncMembership() {
    setSyncing(true);
    setSyncResult("");
    try {
      const res = await fetch("/api/sync-membership", { method: "POST" });
      const body = (await res.json()) as {
        foundInKit?: boolean;
        plan?: string;
        foundingTagSeen?: boolean;
        error?: string;
      };
      if (!res.ok) throw new Error(body.error ?? "sync failed");
      if (!body.foundInKit) {
        setSyncResult(
          "We couldn't find that email on the free list. If you joined with a different email, sign in with that one instead.",
        );
      } else if (body.plan === "founding") {
        setSyncResult(
          "Synced — your account now shows Founding member. Refresh the page to see the archive unlock.",
        );
      } else {
        setSyncResult(
          "Synced — you're on the free list, and no founding purchase was found for this email yet. When founding checkout opens and you join, run this again.",
        );
      }
    } catch {
      setSyncResult("Sync didn't go through — please try again.");
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div className="container">
      <div className="page-head">
        <h1>My account</h1>
        <p className="week">{profile.email}</p>
      </div>

      {notice && (
        <p className="form-success" role="status">
          {notice}
        </p>
      )}

      <section className="section account-section">
        <h2>Your plan</h2>
        {profile.plan === "founding" ? (
          <div className="plan-card">
            <h3>Founding member — $29/month, locked</h3>
            <p>
              You get the full weekly digest, the member archive below, and
              closing-soon alerts for your saved searches.
            </p>
            <p>
              To change or cancel your membership, use the manage link in any
              digest email — or reply to one and we&apos;ll sort it out.
            </p>
          </div>
        ) : (
          <div className="plan-card">
            <h3>Free list</h3>
            <p>
              Founding checkout isn&apos;t open yet — you&apos;re on the free
              list, and you&apos;ll get the payment link first. Founding is
              $29/month, locked (regular $49/month), and nobody is charged
              until they choose to join.
            </p>
            <p>
              <Link href="/join">About founding membership →</Link>
            </p>
          </div>
        )}
        <p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={syncMembership}
            disabled={syncing}
          >
            {syncing ? "Syncing…" : "Sync my membership"}
          </button>{" "}
          <span className="form-note">
            Just joined founding, or paid with a different email? This
            re-checks your membership against the mailing list.
          </span>
        </p>
        {syncResult && (
          <p className="form-success" role="status">
            {syncResult}
          </p>
        )}
      </section>

      <section className="section account-section">
        <h2>Preferences</h2>
        <div className="form-field">
          <label htmlFor="business_name">
            Business name <span className="optional">(optional)</span>
          </label>
          <input
            type="text"
            id="business_name"
            value={businessName}
            maxLength={120}
            placeholder="Your company"
            onChange={(e) => setBusinessName(e.target.value)}
            onBlur={() => {
              if (businessName !== (profile.business_name ?? "")) {
                void saveProfile({ business_name: businessName || null });
              }
            }}
          />
        </div>
        <label className="check-item">
          <input
            type="checkbox"
            checked={emailAlerts}
            onChange={(e) => {
              setEmailAlerts(e.target.checked);
              void saveProfile({ email_alerts: e.target.checked });
            }}
            disabled={prefsSaving}
          />
          Email me closing-soon alerts for my saved searches
        </label>
        <p className="form-note">
          Turning alerts off here never unsubscribes you from the weekly
          digest — that&apos;s the mailing list, managed separately.
        </p>
      </section>

      <section className="section account-section">
        <h2>
          Saved searches{" "}
          <span className="region-meta">
            {searches.length} of {MAX_SAVED_SEARCHES}
          </span>
        </h2>
        <p className="section-intro">
          The board&apos;s filters, saved. A tender matches a search when its
          trade and region match — leave either blank to match everything.
          Alerts go out once a morning, only when a match is closing within
          your window.
        </p>

        {searches.length === 0 && !creating && (
          <p className="section-intro">
            No saved searches yet — create your first one below.
          </p>
        )}

        {searches.map((s) =>
          editingId === s.id ? (
            <div className="search-card" key={s.id}>
              <SearchForm
                initial={{
                  name: s.name,
                  trades: s.trades,
                  regions: s.regions,
                  alert_enabled: s.alert_enabled,
                  alert_days: s.alert_days,
                }}
                onCancel={() => setEditingId(null)}
                onSave={(draft) => updateSearch(s.id, draft)}
                saving={saving}
              />
            </div>
          ) : (
            <article className="search-card" key={s.id}>
              <h3>{s.name}</h3>
              <p className="meta">
                {s.trades.length > 0 ? s.trades.join(", ") : "All trades"}
                {" · "}
                {s.regions.length > 0 ? s.regions.join(", ") : "All regions"}
              </p>
              <p className="meta">
                {s.alert_enabled
                  ? `Alerts on — closing within ${s.alert_days} day${s.alert_days === 1 ? "" : "s"}`
                  : "Alerts off for this search"}
              </p>
              <div className="form-row">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setEditingId(s.id)}
                >
                  Edit
                </button>
                {confirmDeleteId === s.id ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={() => void deleteSearch(s.id)}
                    >
                      Yes, delete it
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setConfirmDeleteId(null)}
                    >
                      Keep it
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setConfirmDeleteId(s.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </article>
          ),
        )}

        {creating ? (
          <div className="search-card">
            <SearchForm
              initial={EMPTY_DRAFT}
              onCancel={() => setCreating(false)}
              onSave={createSearch}
              saving={saving}
            />
          </div>
        ) : (
          <p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setCreating(true)}
              disabled={atCap}
            >
              New saved search
            </button>{" "}
            {atCap && (
              <span className="form-note">
                That&apos;s the limit — 5 saved searches covers most shops.
                Delete one to add another.
              </span>
            )}
          </p>
        )}
      </section>

      <section className="section account-section">
        <h2>Member archive</h2>
        <p className="section-intro">
          {profile.plan === "founding"
            ? "Full past issues, unlocked for founding members."
            : "Full past issues are a founding-member perk. The free sample stays public for everyone."}
        </p>
        <p>
          <Link href="/issues">Browse the issue archive →</Link> ·{" "}
          <Link href="/board">Tender board →</Link> ·{" "}
          <Link href="/sample">Free sample issue →</Link>
        </p>
        <form action="/api/sign-out" method="post">
          <button type="submit" className="btn btn-secondary">
            Sign out
          </button>
        </form>
      </section>
    </div>
  );
}
