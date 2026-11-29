import { getLastSync } from "@/lib/queries.ts";

const WIB = "Asia/Jakarta";
const fmtFull = (d: Date) =>
  new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: WIB }).format(d) + " WIB";
const fmtDay = (d: Date) =>
  new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", timeZone: WIB }).format(d);

/** Next scheduled sync: Sunday 03:00 WIB (Saturday 20:00 UTC), see .github/workflows/sync-scopus.yml. */
function nextSync(now = new Date()) {
  const d = new Date(now);
  d.setUTCHours(20, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() + ((6 - d.getUTCDay() + 7) % 7));
  if (d <= now) d.setUTCDate(d.getUTCDate() + 7);
  return d;
}

/** "Last update" badge in the top bar, from the latest successful sync run. */
export default async function LastUpdate() {
  let last: Awaited<ReturnType<typeof getLastSync>> = null;
  try { last = await getLastSync(); } catch { /* database unreachable: show the schedule only */ }
  const next = nextSync();
  const title = `${last ? `Sinkronisasi Scopus terakhir: ${fmtFull(new Date(last.finishedAt))}${last.status === "partial" ? " (sebagian dosen gagal diperbarui)" : ""}. ` : ""}Pembaruan berikutnya: ${fmtDay(next)}, pukul 03.00 WIB.`;
  return (
    <span className="last-update" title={title}>
      <span className={`pulse ${last?.status === "partial" ? "warn" : ""}`} aria-hidden="true" />
      <span className="lu-text">
        <span className="lu-label">Pembaruan terakhir</span>
        <b>{last ? fmtFull(new Date(last.finishedAt)) : "belum ada"}</b>
      </span>
    </span>
  );
}
