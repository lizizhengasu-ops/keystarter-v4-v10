import { Link } from "react-router-dom";
import data from "../data/rules-tracker.json";

/* Living rules page (UHC-assets batch, 2026-12-30). Content is driven by
   src/data/rules-tracker.json — update that file, not this component.
   Every entry: date + status + official Microsoft source. No prices. */

interface Entry { id: string; topic: string; date: string; status: string; what: string; sourceLabel: string; sourceUrl: string; guideSlug: string }

export default function RulesPage() {
  const entries = (data.entries as Entry[]).slice().sort((a, b) => a.date.localeCompare(b.date));
  return (
    <main className="max-w-4xl mx-auto px-6 py-14">
      <h1 className="text-3xl md:text-4xl font-bold mb-4">Microsoft licensing &amp; support rules, tracked</h1>
      <p className="text-sm text-[#6e6e73] leading-relaxed mb-3 max-w-2xl">
        One page for the dates that change what a licence is worth: Windows 10 ESU, Windows 11 26H1 and 26H2, the Secure Boot certificate expiry, Office end of support, and Windows Server lifecycle. Each entry carries its date, its current status, and the Microsoft page it came from. When Microsoft moves a date, this page is where we update it — the URL does not change.
      </p>
      <p className="text-xs text-[#6e6e73] mb-8">Last checked against Microsoft sources: {data.updated}. Found a date we have wrong? <Link className="text-[#1E3A5F] underline" to="/support">Tell us</Link> — corrections go on this page with the source.</p>

      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm border border-[#e8e8ed] rounded-2xl overflow-hidden">
          <thead><tr className="bg-[#f5f5f7] text-left"><th className="p-3 font-bold">Date</th><th className="p-3 font-bold">Rule</th><th className="p-3 font-bold">Status</th></tr></thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.id} className="border-t border-[#e8e8ed]">
                <td className="p-3 whitespace-nowrap font-mono text-xs">{e.date}</td>
                <td className="p-3"><a className="text-[#1E3A5F] underline" href={`#${e.id}`}>{e.topic}</a></td>
                <td className="p-3 text-[#6e6e73]">{e.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4">
        {entries.map((e) => (
          <section key={e.id} id={e.id} className="bg-white rounded-2xl border border-[#e8e8ed] p-6">
            <p className="text-xs font-mono text-[#6e6e73] mb-1">{e.date} · {e.status}</p>
            <h2 className="text-lg font-bold mb-2">{e.topic}</h2>
            <p className="text-sm leading-relaxed mb-3">{e.what}</p>
            <p className="text-xs text-[#6e6e73]">
              Source: <a className="text-[#1E3A5F] underline" href={e.sourceUrl} target="_blank" rel="noreferrer">{e.sourceLabel}</a>
              {e.guideSlug ? <> · Our guide: <Link className="text-[#1E3A5F] underline" to={`/blog/${e.guideSlug}`}>read the long version</Link></> : null}
            </p>
          </section>
        ))}
      </div>

      <section className="mt-10 bg-[#f5f5f7] rounded-2xl p-6">
        <h2 className="text-lg font-bold mb-2">Citing this page</h2>
        <p className="text-sm leading-relaxed mb-2">If you quote a date from here, cite it like this so readers can tell how fresh it is:</p>
        <p className="text-sm font-mono bg-white border border-[#e8e8ed] rounded-xl p-3">KeyStarter, "Microsoft licensing &amp; support rules, tracked", checked {data.updated}, https://keys-starter.com/microsoft-licensing-rules</p>
        <p className="text-xs text-[#6e6e73] mt-3">What this page is not: it does not replace Microsoft's lifecycle pages, and it does not cover agreement-specific terms. Your Volume agreement, if you have one, wins over anything written here.</p>
      </section>

      <p className="text-sm mt-8 flex flex-wrap gap-4">
        <Link className="text-[#1E3A5F] underline" to="/tools/esu-checker">Check your ESU eligibility</Link>
        <Link className="text-[#1E3A5F] underline" to="/tools">All tools</Link>
        <Link className="text-[#1E3A5F] underline" to="/licensing">How licensing works here</Link>
      </p>
    </main>
  );
}
