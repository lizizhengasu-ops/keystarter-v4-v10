import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CtaBand from "../components/CtaBand";

/* Tools hub + three pure-front-end tools (UHC-assets batch, 2026-12-30).
   Facts: error-code meanings match the site's existing error-code guides
   (slugs below); ESU dates from Microsoft Learn; licence rules match the
   product lines as sold here. No price figures anywhere (site rule). */

const wrap = "ks-container py-10 md:py-14";
const card = "ks-verdict";
const h1 = "ks-h1 font-bold mb-4";
const sub = "text-[17px] text-[#41546B] leading-relaxed mb-8 max-w-2xl";
const btn = "ks-opt";
const optBtn = (on: boolean) => btn;

export function ToolsHubPage() {
  const tools = [
    { to: "/tools/error-code-lookup", n: "01", t: "Activation error code lookup", d: "Type the code Windows showed you — 0xC004F074 and friends — and get what it means and the next step, before you buy anything.", icon: (<><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>) },
    { to: "/tools/license-chooser", n: "02", t: "Which licence type fits?", d: "Three questions — how many PCs, motherboard plans, moving the licence later — and a straight OEM, Retail or volume answer, including when the answer is none of ours.", icon: (<><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M6 9v6M18 6a3 3 0 1 0-3 3c0 4-6 3-6 6"/></>) },
    { to: "/tools/esu-checker", n: "03", t: "Windows 10 ESU eligibility check", d: "Windows 10 support ended on 14 October 2025. Answer four questions to see whether consumer ESU, commercial ESU, an upgrade or a new PC is your actual route.", icon: (<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></>) },
  ];
  return (
    <main className={wrap}>
      <p className="ks-eyebrow mb-3">Free tools · No email needed · Runs in your browser</p>
      <h1 className={h1}>Tools</h1>
      <div className="lg:grid lg:grid-cols-[1fr_340px] lg:gap-14 lg:items-start">
      <p className={sub}>Small tools that answer one question each. They run in your browser, they ask for no email address, and two of the three can tell you not to buy anything — that is deliberate. Dates and rules are checked against Microsoft's own pages; the rule dates live on the <Link className="text-[#1E3A5F] underline" to="/microsoft-licensing-rules">licensing rules tracker</Link>.</p>
      <aside className="hidden lg:block ks-card bg-[#F6F9FC] p-6 mb-8" aria-label="How to pick a tool">
        <p className="ks-eyebrow mb-3">Which one first?</p>
        <ul className="space-y-3 text-[15px] leading-relaxed text-[#33475E]">
          <li><strong className="text-[#0A1628]">Code on screen?</strong> Start with the error-code lookup.</li>
          <li><strong className="text-[#0A1628]">Buying next?</strong> The licence chooser rules types in or out.</li>
          <li><strong className="text-[#0A1628]">Windows 10 machine?</strong> Check ESU eligibility before spending.</li>
        </ul>
      </aside>
      </div>
      <p className="ks-eyebrow mb-2"><span className="ks-chapter-num">01</span> Answer one question</p>
      <h2 className="ks-section-title mb-6">The three tools</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {tools.map((x) => (
          <Link key={x.to} to={x.to} className="ks-card group flex h-full flex-col p-6" data-reveal>
            <span className="flex items-center justify-between mb-4">
              <span className="inline-flex w-11 h-11 rounded-xl bg-[#E3EEF9] text-[#0F6CBD] items-center justify-center" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{x.icon}</svg>
              </span>
              <span className="ks-chapter-num" aria-hidden="true">{x.n}</span>
            </span>
            <p className="text-[17px] font-bold text-[#0A1628] mb-2">{x.t}</p>
            <p className="text-[15px] text-[#33475E] leading-relaxed mb-5">{x.d}</p>
            <span className="ks-slice block mb-5" aria-hidden="true">
              {x.n === "01" && (<span className="flex items-center justify-between gap-2"><span className="font-mono text-sm font-semibold text-[#0A1628] bg-white border border-[#C9D6E4] rounded-lg px-3 py-2">0xC004F074</span><span className="ks-chip">KMS unreachable</span></span>)}
              {x.n === "02" && (<span className="flex flex-wrap gap-1.5"><span className="ks-chip !bg-[#0F6CBD] !text-white">OEM</span><span className="ks-chip">Retail</span><span className="ks-chip">Volume</span></span>)}
              {x.n === "03" && (<span className="block text-sm text-[#33475E]"><span className="flex justify-between py-0.5"><span>Windows 10 support</span><strong className="text-[#0A1628]">Ended</strong></span><span className="flex justify-between py-0.5"><span>Consumer ESU</span><strong className="text-[#0A1628]">To Oct 2027</strong></span></span>)}
            </span>
            <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5AA3]">{x.n === "01" ? "Look up a code" : x.n === "02" ? "Answer three questions" : "Check eligibility"} <span aria-hidden="true" className="ks-arrow">→</span></span>
          </Link>
        ))}
      </div>
      <p className="ks-eyebrow mt-14 mb-2"><span className="ks-chapter-num">02</span> The long versions</p>
      <h2 className="ks-section-title mb-6">Guides, rules and a person</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { to: "/microsoft-licensing-rules", n: "04", cta: "See the rule dates", t: "Licensing rules tracker", d: "The rule dates behind these tools, checked against Microsoft's pages.", icon: (<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>) },
          { to: "/blog/windows-activation-guides", n: "05", cta: "Read the guides", t: "Activation guides hub", d: "The long versions, organised by error code and problem type.", icon: (<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>) },
          { to: "/support", n: "06", cta: "Ask support", t: "Ask support", d: "Send the order number, error code and a screenshot — replies within 24 hours.", icon: (<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>) },
        ].map((x) => (
          <Link key={x.to} to={x.to} className="ks-card group flex h-full flex-col p-6" data-reveal>
            <span className="flex items-center justify-between mb-4">
              <span className="inline-flex w-11 h-11 rounded-xl bg-[#E3EEF9] text-[#0F6CBD] items-center justify-center" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{x.icon}</svg>
              </span>
              <span className="ks-chapter-num" aria-hidden="true">{x.n}</span>
            </span>
            <p className="text-[17px] font-bold text-[#0A1628] mb-2">{x.t}</p>
            <p className="text-[15px] text-[#33475E] leading-relaxed mb-5">{x.d}</p>
            <span className="ks-slice block mb-5" aria-hidden="true">
              {x.n === "04" && (<span className="flex flex-wrap gap-1.5"><span className="ks-chip">Support dates</span><span className="ks-chip">Binding rules</span><span className="ks-chip">Checked vs Microsoft</span></span>)}
              {x.n === "05" && (<span className="flex flex-wrap gap-1.5"><span className="ks-chip font-mono">0xC004F074</span><span className="ks-chip font-mono">0xC004C003</span><span className="ks-chip">By problem type</span></span>)}
              {x.n === "06" && (<span className="block text-sm text-[#33475E]"><span className="flex justify-between py-0.5"><span>Order number</span><strong className="text-[#0A1628]">+</strong></span><span className="flex justify-between py-0.5"><span>Error code &amp; screenshot</span><strong className="text-[#0A1628]">24h reply</strong></span></span>)}
            </span>
            <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5AA3]">{x.cta} <span aria-hidden="true" className="ks-arrow">→</span></span>
          </Link>
        ))}
      </div>
      <div className="mt-14">
      <CtaBand bare eyebrow="Got your answer?" title="Now match the licence to the machine"
        lede="If a tool pointed you at a licence type, the catalog groups listings the same way — binding rule first, live price on the card. If it told you not to buy, that answer stands too."
        primary={{ label: "Browse products", to: "/products" }}
        secondary={{ label: "Read the guides", to: "/blog" }} />
      </div>
    </main>
  );
}

interface CodeEntry { code: string; title: string; meaning: string; next: string; wont: string; slug: string }
const CODES: CodeEntry[] = [
  { code: "0xC004C003", title: "Key blocked", meaning: "Microsoft's activation server has blocked this key. It usually means the key was issued for a different channel, leaked, or used past its allowed count.", next: "Stop retrying — the block is server-side. Check where the key came from and ask that seller for a replacement or refund. If it came from us, contact support with your order number.", wont: "Rearm, registry edits and activation scripts will not unblock a server-blocked key.", slug: "windows-activation-error-0xc004c003-key-blocked-fix" },
  { code: "0xC004C008", title: "Unlock limit / hardware change", meaning: "The key has been activated on more hardware than its licence allows, or the motherboard changed under a licence bound to the old board. Common after a motherboard replacement with an OEM key.", next: "If you only reinstalled on the same motherboard, try activation again and then phone activation. If the motherboard is new and the key is OEM, the licence stayed with the old board — you need a new key for the new board.", wont: "Rearm does not reset the hardware binding; it only extends the grace timer on an unactivated install.", slug: "windows-activation-error-0xc004c008-after-motherboard-replacement" },
  { code: "0xC004C060", title: "Key blocked (non-genuine)", meaning: "Windows reports the key as blocked, often with a non-genuine notice. Same family as 0xC004C003: the server, not your PC, is refusing.", next: "Verify the key channel with slmgr, then go back to the seller. A blocked key is a seller problem, not a settings problem.", wont: "Changing DNS, time zone or region does not clear a block.", slug: "windows-key-blocked-0xc004c060-fix" },
  { code: "0xC004F034", title: "Edition mismatch", meaning: "The key is for a different edition than the one installed — a Pro key on a Home install, or the reverse. The key itself may be perfectly good.", next: "Check Settings, System, About for the installed edition. Either install the edition the key belongs to, or get a key for the edition you have. Changing edition with a matching key is usually an in-place upgrade, not a reinstall.", wont: "Forcing the key with slmgr /ipk does not convert editions; it just fails with the same code.", slug: "windows-activation-error-0xc004f034-edition-mismatch-fix" },
  { code: "0xC004F050", title: "Key not valid for this install", meaning: "Windows does not accept the key for this installation — wrong edition, wrong version (a Windows 10 key on a Windows 11 install that does not accept it), or a mistyped character.", next: "Re-type the key rather than pasting, confirm edition and version match, and confirm you are entering a product key, not an order number or a MAK count.", wont: "Repeated attempts do not wear the server down; three careful checks beat thirty retries.", slug: "windows-activation-error-0xc004f050-key-not-working-fix" },
  { code: "0xC004F074", title: "KMS server unreachable", meaning: "This PC is configured to activate against an organisation's KMS host and cannot reach it — typical after leaving a company network, a reimage, or a VPN change. It says nothing about whether a retail or OEM key would work.", next: "If the PC still belongs to that organisation, reconnect to its network or VPN and activate again. If it is now your own PC, it needs its own licence: install a retail or OEM key and Windows leaves KMS mode.", wont: "Pointing the PC at a public KMS server you found online is not a licence and usually stops working within 180 days.", slug: "windows-activation-error-0xc004f074-kms-unreachable-fix" },
];

export function ErrorCodeLookupPage() {
  const [q, setQ] = useState("");
  const norm = q.trim().toUpperCase().replace(/^0X/, "0x");
  const hit = useMemo(() => CODES.find((c) => c.code.toUpperCase() === norm.toUpperCase()), [norm]);
  const partial = useMemo(() => (norm.length >= 4 ? CODES.filter((c) => c.code.toUpperCase().includes(norm.toUpperCase().replace("0x", ""))) : []), [norm]);
  return (
    <main className={wrap}>
      <p className="text-sm font-medium text-[#41546B] mb-3"><Link className="underline" to="/tools">Tools</Link> / Error code lookup</p>
      <h1 className={h1}>Activation error code lookup</h1>
      <p className={sub}>Type the code exactly as Windows showed it, for example 0xC004F074. You get what it means, the next step, and — because it saves people money — what will not fix it.</p>
      <label className="ks-label" htmlFor="code-input">Error code</label>
      <input id="code-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="0xC004F074"
        className="ks-field ks-code-input w-full max-w-md" />
      <div className="flex flex-wrap gap-2 mt-3">
        {CODES.map((c) => <button key={c.code} className={optBtn(hit?.code === c.code)} aria-pressed={hit?.code === c.code} onClick={() => setQ(c.code)}>{c.code}</button>)}
      </div>
      {hit ? (
        <section className={card + " mt-8"}>
          <p className="ks-eyebrow mb-2">Result</p><h2 className="text-2xl font-bold text-[#0A1628] mb-3">{hit.code} — {hit.title}</h2>
          <p className="text-[15.5px] leading-[1.7] text-[#33475E] mb-3 max-w-[68ch]"><strong>What it means.</strong> {hit.meaning}</p>
          <p className="text-[15.5px] leading-[1.7] text-[#33475E] mb-3 max-w-[68ch]"><strong>Next step.</strong> {hit.next}</p>
          <p className="text-[15.5px] leading-[1.7] text-[#33475E] mb-4 max-w-[68ch]"><strong>What won't fix it.</strong> {hit.wont}</p>
          <p className="text-sm">Long version: <Link className="text-[#1E3A5F] underline" to={`/blog/${hit.slug}`}>the full {hit.code} guide</Link>. Still stuck after that? <Link className="text-[#1E3A5F] underline" to="/support">Ask support</Link> with the code and your edition.</p>
        </section>
      ) : norm.length >= 4 ? (
        <section className={card + " mt-8"}>
          <p className="ks-eyebrow mb-2">No exact match</p><h2 className="text-2xl font-bold text-[#0A1628] mb-3">No exact match in this tool</h2>
          <p className="text-[15.5px] text-[#33475E] leading-[1.7] mb-3 max-w-[68ch]">This lookup covers the six codes our guides cover in depth. {partial.length > 0 ? "Close matches are highlighted above. " : ""}For anything else, start with the <Link className="text-[#1E3A5F] underline" to="/blog/windows-activation-error-codes-complete-fix-index">complete error-code index</Link> — and do not buy a new key until you know whether the old one is blocked, mismatched, or just pointing at a KMS server that is no longer there. Those are three different problems with three different costs.</p>
        </section>
      ) : null}
    </main>
  );
}

export function LicenseChooserPage() {
  const [pcs, setPcs] = useState("");
  const [board, setBoard] = useState("");
  const [move, setMove] = useState("");
  const done = pcs && board && move;
  let verdict = "", why = "", wont = "";
  if (done) {
    if (pcs === "fleet") {
      verdict = "Volume route — talk to us before buying individual keys";
      why = "At fleet scale the question stops being which key and becomes how the estate is managed: agreement rights, imaging, and activation method. A bulk order here is individual OEM, perpetual or IoT licences, not a Microsoft Volume agreement — if your estate needs agreement rights, the written quote will say so rather than sell you the wrong thing.";
      wont = "Individual keys do not become a Volume agreement by buying a lot of them.";
    } else if (move === "yes" || board === "yes") {
      verdict = "Retail licence";
      why = "You plan to change the motherboard or move the licence to another PC. A Retail licence is the one that allows transfer to new hardware; an OEM licence is bound to the first motherboard and stays with it.";
      wont = "An OEM key will not follow you to the new board — that is exactly the 0xC004C008 situation in the error-code lookup.";
    } else if (pcs === "several") {
      verdict = "OEM per PC, quoted as a small batch";
      why = "Several PCs, no motherboard swaps planned, no transfers: one OEM licence per motherboard is the straightforward route, and from five keys it is quoted per order on the B2B page instead of bought one at a time.";
      wont = "OEM licences cannot be pooled, split across PCs, or moved later when a board dies out of warranty.";
    } else {
      verdict = "OEM licence";
      why = "One PC, keeping its motherboard, no plans to move the licence: OEM matches how the PC will actually live. Reinstalling Windows on the same motherboard does not consume a new licence.";
      wont = "If the motherboard is replaced later, the OEM licence does not transfer — budget for a new key then, or choose Retail now.";
    }
  }
  const Q = ({ label, val, set, opts }: { label: string; val: string; set: (v: string) => void; opts: [string, string][] }) => (
    <div className="mb-6">
      <p className="text-base font-bold text-[#0A1628] mb-3">{label}</p>
      <div className="flex flex-wrap gap-2">{opts.map(([v, t]) => <button key={v} className={optBtn(val === v)} aria-pressed={val === v} onClick={() => set(v)}>{t}</button>)}</div>
    </div>
  );
  return (
    <main className={wrap}>
      <p className="text-sm font-medium text-[#41546B] mb-3"><Link className="underline" to="/tools">Tools</Link> / Licence chooser</p>
      <h1 className={h1}>Which licence type fits?</h1>
      <p className={sub}>OEM, Retail and Volume differ in binding and transfer rules, not in the Windows you get. Three questions, answered honestly — including the case where the right answer is a Volume agreement we do not sell.</p>
      <Q label="1. How many PCs?" val={pcs} set={setPcs} opts={[["one", "One PC"], ["several", "Several PCs (a team, a lab, a small office)"], ["fleet", "A fleet we manage centrally"]]} />
      <Q label="2. Will the motherboard be replaced during this PC's life?" val={board} set={setBoard} opts={[["no", "No — the board stays"], ["yes", "Yes, or I upgrade boards often"]]} />
      <Q label="3. Do you want to move this licence to a different PC later?" val={move} set={setMove} opts={[["no", "No"], ["yes", "Yes — the licence should outlive this PC"]]} />
      {done && (
        <section className={card + " mt-4"}>
          <p className="ks-eyebrow mb-2">Result</p><h2 className="text-2xl font-bold text-[#0A1628] mb-3">{verdict}</h2>
          <p className="text-[15.5px] leading-[1.7] text-[#33475E] mb-3 max-w-[68ch]">{why}</p>
          <p className="text-[15.5px] leading-[1.7] text-[#33475E] mb-4 max-w-[68ch]"><strong>The limit to know first:</strong> {wont}</p>
          <p className="text-sm flex flex-wrap gap-4">
            <Link className="text-[#1E3A5F] underline" to="/products">See the products</Link>
            <Link className="text-[#1E3A5F] underline" to="/b2b">Ask for a batch quote</Link>
            <Link className="text-[#1E3A5F] underline" to="/licensing">How licensing works here</Link>
          </p>
        </section>
      )}
    </main>
  );
}

export function EsuCheckerPage() {
  const [os, setOs] = useState("");
  const [use, setUse] = useState("");
  const [joined, setJoined] = useState("");
  const [upgrade, setUpgrade] = useState("");
  const done = os && use && joined && upgrade;
  let verdict = "", why = "";
  if (done) {
    if (os === "win11") { verdict = "No ESU needed"; why = "ESU is a Windows 10 program. A PC already on Windows 11 gets security updates through its version's normal servicing window — check the version dates on the rules tracker instead of enrolling in anything."; }
    else if (os === "ltsc") { verdict = "Check your LTSC date first"; why = "LTSC editions do not follow the 14 October 2025 date. Windows 10 Enterprise LTSC 2021 runs to January 2027 and IoT Enterprise LTSC 2021 far longer. Enrolling an LTSC PC in regular ESU is paying for cover it may already have."; }
    else if (upgrade === "yes") { verdict = "Upgrade to Windows 11 — ESU is the second choice"; why = "If the PC meets Windows 11 requirements, the upgrade is the route Microsoft recommends and it ends the ESU question entirely. ESU buys time on Windows 10; it adds no features and does not make an old PC younger."; }
    else if (use === "business" || joined === "yes") { verdict = "Commercial ESU through Volume Licensing"; why = "Consumer ESU excludes commercial use and domain-joined, Microsoft Entra joined or MDM-managed devices. Organisations buy ESU by the year through Volume Licensing, for up to three years after 14 October 2025, and later years require paying for the earlier ones too. The PC must be on Windows 10 version 22H2."; }
    else { verdict = "Consumer ESU fits"; why = "A home PC on Windows 10 version 22H2, not domain-joined or managed, can enrol in consumer ESU and receive critical and important security updates until 12 October 2027. One enrolment covers up to 10 devices. It covers security fixes only — no features, no general technical support."; }
  }
  const Q = ({ label, val, set, opts }: { label: string; val: string; set: (v: string) => void; opts: [string, string][] }) => (
    <div className="mb-6">
      <p className="text-base font-bold text-[#0A1628] mb-3">{label}</p>
      <div className="flex flex-wrap gap-2">{opts.map(([v, t]) => <button key={v} className={optBtn(val === v)} aria-pressed={val === v} onClick={() => set(v)}>{t}</button>)}</div>
    </div>
  );
  return (
    <main className={wrap}>
      <p className="text-sm font-medium text-[#41546B] mb-3"><Link className="underline" to="/tools">Tools</Link> / ESU checker</p>
      <h1 className={h1}>Windows 10 ESU eligibility check</h1>
      <p className={sub}>Windows 10 support ended on 14 October 2025. Extended Security Updates (ESU) keep security fixes coming on enrolled PCs — consumer enrolment runs to 12 October 2027, commercial cover up to three years past end of support. Four questions sort out which route is actually yours. Source: <a className="text-[#1E3A5F] underline" href="https://learn.microsoft.com/en-us/windows/whats-new/extended-security-updates" target="_blank" rel="noreferrer">Microsoft Learn, ESU program for Windows 10</a>.</p>
      <Q label="1. What is the PC running?" val={os} set={setOs} opts={[["win10", "Windows 10 (Home or Pro, version 22H2)"], ["ltsc", "Windows 10 LTSC / IoT Enterprise"], ["win11", "Windows 11 already"]]} />
      <Q label="2. How is the PC used?" val={use} set={setUse} opts={[["home", "At home, personal use"], ["business", "For a business or organisation"]]} />
      <Q label="3. Is it domain-joined, Microsoft Entra joined, or managed by MDM/Intune?" val={joined} set={setJoined} opts={[["no", "No"], ["yes", "Yes"], ["unsure", "Not sure"]]} />
      <Q label="4. Does the PC meet Windows 11 requirements?" val={upgrade} set={setUpgrade} opts={[["yes", "Yes"], ["no", "No — hardware is too old"], ["unsure", "Not sure"]]} />
      {done && (
        <section className={card + " mt-4"}>
          <p className="ks-eyebrow mb-2">Result</p><h2 className="text-2xl font-bold text-[#0A1628] mb-3">{verdict}</h2>
          <p className="text-[15.5px] leading-[1.7] text-[#33475E] mb-3 max-w-[68ch]">{why}</p>
          {(joined === "unsure" || upgrade === "unsure") && <p className="text-[15.5px] leading-[1.7] text-[#33475E] mb-3 max-w-[68ch]">You answered "not sure" — that answer changes the route, so check before enrolling: Settings, Accounts, Access work or school shows joined/managed state, and Microsoft's PC Health Check app answers the Windows 11 question.</p>}
          <p className="text-sm flex flex-wrap gap-4">
            <Link className="text-[#1E3A5F] underline" to="/blog/windows-10-esu-enrollment-guide">ESU enrolment guide</Link>
            <Link className="text-[#1E3A5F] underline" to="/microsoft-licensing-rules">All the rule dates</Link>
            <Link className="text-[#1E3A5F] underline" to="/b2b">ESU for a fleet — ask us</Link>
          </p>
        </section>
      )}
    </main>
  );
}
