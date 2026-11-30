// Issue teaser — parses an issue's markdown into the small set of facts
// the lock screen shows visitors: tender titles + closing dates + counts,
// long-window titles, grant titles. Only titles, dates and counts — the
// full tender descriptions stay behind the founding gate (and the soft
// gate note stays on the page: the real paywall is the emailed digest).
//
// The parser follows the issue files' own structure, which is the same in
// all three issues:
//   ## ⏰ Closing first — tenders
//     ### <closes label> · NEW | Still open…
//     **<title>**
//     <buyer> · <location>
//     …description…
//     → Official source: <url>
//   ## 📋 Get on the list — long-window opportunities
//     - **NEW — <title> — response by <date>** …
//     - **<title>** · *Still open…*
//   ## 💰 Grants, rebates & money for your shop and your customers
//     ### <title>
//     …description…
//     → Official source: <url>
// It is deliberately tolerant: a section it can't find yields an empty
// list, never a crash, and the page falls back to the counts in
// lib/issues.ts.

export type TeaserTender = {
  closes: string;
  title: string;
  buyer: string;
  sourceUrl: string | null;
};

export type TeaserLongWindow = {
  title: string;
  closes: string | null;
};

export type IssueTeaser = {
  tenders: TeaserTender[];
  longWindow: TeaserLongWindow[];
  grants: { title: string }[];
};

function sectionLines(lines: string[], startRe: RegExp): string[] {
  const start = lines.findIndex((l) => startRe.test(l));
  if (start === -1) return [];
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (lines[i].startsWith("## ")) {
      end = i;
      break;
    }
  }
  return lines.slice(start + 1, end);
}

function parseTenders(lines: string[]): TeaserTender[] {
  const tenders: TeaserTender[] = [];
  let current: TeaserTender | null = null;
  let seenTitle = false;

  const flush = () => {
    if (current && current.title) tenders.push(current);
    current = null;
    seenTitle = false;
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith("### ")) {
      flush();
      // "Fri Dec 4, 2026 *(time not shown…)* · NEW" -> the closes part.
      const closes = line.slice(4).split(" · ")[0].trim();
      current = { closes, title: "", buyer: "", sourceUrl: null };
      continue;
    }
    if (!current) continue;
    if (!seenTitle && line.startsWith("**")) {
      // Title is the first bold segment. Some entries carry a status
      // after it ("**Title** · NEW"), so match the closing ** rather
      // than requiring the line to end with it.
      const end = line.indexOf("**", 2);
      if (end !== -1) {
        current.title = line.slice(2, end).trim();
        seenTitle = true;
        continue;
      }
    }
    if (seenTitle && !current.buyer && line && !line.startsWith("→")) {
      current.buyer = line;
      continue;
    }
    if (line.startsWith("→ Official source:")) {
      const url = line
        .replace(/^→ Official source:\s*/, "")
        .trim()
        .split(/\s/)[0];
      current.sourceUrl = url || null;
    }
  }
  flush();
  return tenders;
}

function parseLongWindow(lines: string[]): TeaserLongWindow[] {
  const items: TeaserLongWindow[] = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!line.startsWith("- **")) continue;
    // Bold segment up to the closing **.
    const boldEnd = line.indexOf("**", 4);
    if (boldEnd === -1) continue;
    let bold = line.slice(4, boldEnd).trim();
    bold = bold.replace(/^NEW —\s*/, "");
    const [title, closes] = bold.split(" — response by ");
    items.push({
      title: title.trim(),
      closes: closes ? closes.trim() : null,
    });
  }
  return items;
}

function parseGrants(lines: string[]): { title: string }[] {
  const grants: { title: string }[] = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith("### ")) {
      grants.push({ title: line.slice(4).trim() });
    }
  }
  return grants;
}

export function parseIssueTeaser(markdown: string): IssueTeaser {
  const lines = markdown.split("\n");
  return {
    tenders: parseTenders(
      sectionLines(lines, /^## .*Closing first/),
    ),
    longWindow: parseLongWindow(
      sectionLines(lines, /^## .*long-window/),
    ),
    grants: parseGrants(sectionLines(lines, /^## .*Grants/)),
  };
}
