"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import TenderCard from "@/components/TenderCard";
import { TENDERS, REGION_OPTIONS, TRADE_OPTIONS } from "@/lib/tenders";

const TORONTO = "America/Toronto";

// Day key in Toronto time, so a 2 p.m. EST closing never lands on the
// wrong calendar day because of the server timezone.
function dayKey(iso: string): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TORONTO,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(iso));
  const get = (t: string) => parts.find((p) => p.type === t)!.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

function monthLabel(year: number, month: number): string {
  // The date is built at UTC midnight to mean "the 1st of this month".
  // Format it in UTC: formatting it in Toronto time would roll it back
  // to the last evening of the previous month (Dec 1 00:00 UTC is Nov 30
  // 19:00 EST), and the label would read "November" over a December grid.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "UTC",
    month: "long",
    year: "numeric",
  }).format(new Date(Date.UTC(year, month, 1)));
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
}

export default function BidCalendar() {
  const searchParams = useSearchParams();
  const urlTrade = searchParams.get("trade") ?? "all";
  const urlRegion = searchParams.get("region") ?? "all";

  const [trade, setTrade] = useState(
    TRADE_OPTIONS.includes(urlTrade) ? urlTrade : "all",
  );
  const [region, setRegion] = useState(
    REGION_OPTIONS.includes(urlRegion) ? urlRegion : "all",
  );

  const filtered = useMemo(
    () =>
      TENDERS.filter(
        (t) =>
          (trade === "all" || t.trades.includes(trade)) &&
          (region === "all" || t.region === region),
      ),
    [trade, region],
  );

  const soonest = useMemo(
    () =>
      [...filtered].sort((a, b) => a.closesISO.localeCompare(b.closesISO))[0],
    [filtered],
  );
  const soonestKey = soonest ? dayKey(soonest.closesISO) : null;

  const [ym, setYm] = useState(() => {
    if (!soonestKey) return { year: 2026, month: 11 };
    const [y, m] = soonestKey.split("-").map(Number);
    return { year: y, month: m - 1 };
  });
  const [selected, setSelected] = useState<string | null>(soonestKey);

  const byDay = useMemo(() => {
    const map = new Map<string, typeof TENDERS>();
    for (const t of filtered) {
      const k = dayKey(t.closesISO);
      const arr = map.get(k) ?? [];
      arr.push(t);
      map.set(k, arr);
    }
    return map;
  }, [filtered]);

  const monthTenders = useMemo(() => {
    const prefix = `${ym.year}-${String(ym.month + 1).padStart(2, "0")}`;
    return [...byDay.entries()]
      .filter(([k]) => k.startsWith(prefix))
      .flatMap(([, arr]) => arr);
  }, [byDay, ym]);

  const selectedTenders = selected
    ? [...(byDay.get(selected) ?? [])].sort((a, b) =>
        a.closesISO.localeCompare(b.closesISO),
      )
    : [];

  const firstWeekday = new Date(Date.UTC(ym.year, ym.month, 1)).getUTCDay();
  const totalDays = daysInMonth(ym.year, ym.month);
  const cells: (number | null)[] = [
    ...Array<null>(firstWeekday).fill(null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  const shift = (delta: number) => {
    const d = new Date(Date.UTC(ym.year, ym.month + delta, 1));
    setYm({ year: d.getUTCFullYear(), month: d.getUTCMonth() });
    setSelected(null);
  };

  const selectedLabel = selected
    ? new Intl.DateTimeFormat("en-CA", {
        timeZone: TORONTO,
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(new Date(`${selected}T12:00:00-05:00`))
    : null;

  return (
    <>
      <div className="filters" role="group" aria-label="Filter calendar">
        <label>
          Trade{" "}
          <select value={trade} onChange={(e) => setTrade(e.target.value)}>
            <option value="all">All trades</option>
            {TRADE_OPTIONS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label>
          Region{" "}
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="all">All regions</option>
            {REGION_OPTIONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="cal-nav">
        <button className="btn btn-secondary" onClick={() => shift(-1)}>
          ← Previous month
        </button>
        <h2>{monthLabel(ym.year, ym.month)}</h2>
        <button className="btn btn-secondary" onClick={() => shift(1)}>
          Next month →
        </button>
      </div>
      <p className="meta">
        {monthTenders.length} tender
        {monthTenders.length === 1 ? "" : "s"} closing in{" "}
        {monthLabel(ym.year, ym.month)}
        {monthTenders.some((t) => t.type === "long-window")
          ? " — including long-window response dates"
          : ""}
        .{" "}
        <span className="cal-legend">
          <span className="cal-dot cal-dot-tender" /> tender closes ·{" "}
          <span className="cal-dot cal-dot-long" /> long-window response
          date
        </span>
      </p>

      <div className="cal-grid" role="grid" aria-label="Bid calendar">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="cal-head">
            {d}
          </div>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <div key={`b-${i}`} className="cal-cell cal-blank" />;
          const key = `${ym.year}-${String(ym.month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const items = byDay.get(key) ?? [];
          const hasLong = items.some((t) => t.type === "long-window");
          return (
            <button
              key={key}
              className={`cal-cell${selected === key ? " cal-selected" : ""}${items.length ? " cal-has" : ""}`}
              onClick={() => setSelected(key)}
              aria-label={`${monthLabel(ym.year, ym.month)} ${day}${items.length ? `, ${items.length} tender${items.length === 1 ? "" : "s"}` : ""}`}
            >
              <span className="cal-day">{day}</span>
              {items.length > 0 && (
                <span className="cal-dots">
                  <span
                    className={`cal-dot ${hasLong ? "cal-dot-long" : "cal-dot-tender"}`}
                  />
                  <span className="cal-count">{items.length}</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      <section className="section">
        {selected && selectedTenders.length > 0 ? (
          <>
            <p className="section-label">Closing {selectedLabel}</p>
            <h2>
              {selectedTenders.length} tender
              {selectedTenders.length === 1 ? "" : "s"}
            </h2>
            {selectedTenders.map((t) => (
              <TenderCard key={t.id} t={t} />
            ))}
          </>
        ) : selected ? (
          <>
            <p className="section-label">Closing {selectedLabel}</p>
            <h2>No tenders closing that day</h2>
            <p className="section-intro">
              Pick a day with a number on it — or{" "}
              <Link href="/board">see the whole board →</Link>
            </p>
          </>
        ) : (
          <>
            <p className="section-label">Pick a day</p>
            <h2>Choose a date to see what closes</h2>
            <p className="section-intro">
              Days with a number have tenders closing. Long-window items
              — advance notices with a response date months out — show
              with a purple dot and are badged on their cards.
            </p>
          </>
        )}
      </section>
    </>
  );
}
