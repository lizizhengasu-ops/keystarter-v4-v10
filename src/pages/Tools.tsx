import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

/* Tools hub + three pure-front-end tools (UHC-assets batch, 2026-12-30).
   Facts: error-code meanings match the site's existing error-code guides
   (slugs below); ESU dates from Microsoft Learn; licence rules match the
   product lines as sold here. No price figures anywhere (site rule). */

const wrap = "max-w-4xl mx-auto px-6 py-14";
const card = "bg-white rounded-2xl border border-[#e8e8ed] p-6";
const h1 = "text-3xl md:text-4xl font-bold mb-4";
const sub = "text-sm text-[#6e6e73] leading-relaxed mb-8 max-w-2xl";
const btn = "px-4 py-2 rounded-xl text-sm font-semibold border cursor-pointer transition";
const optBtn = (on: boolean) =>
  btn + (on ? " bg-[#1E3A5F] text-white border-[#1E3A5F]" : " bg-white text-[#1d1d1f] border-[#e8e8ed] hover:border-[#1E3A5F]");

export function ToolsHubPage() {
  const tools = [
    { to: "/tools/error-code-lookup", t: "Activation error code lookup", d: "Type the code Windows showed you — 0xC004F074 and friends — and get what it means and the next step, before you buy anything." },
    { to: "/tools/license-chooser", t: "Which licence type fits?", d: "Three questions — how many PCs, motherboard plans, moving the licence later — and a straight OEM, Retail or volume answer, including when the answer is none of ours." },
    { to: "/tools/esu-checker", t: "Windows 10 ESU eligibility check", d: "Windows 10 support ended on 14 October 2025. Answer four questions to see whether consumer ESU, commercial ESU, an upgrade or a new PC is your actual route." },
  ];
  return (
    <main className={wrap}>
      <h1 className={h1}>Tools</h1>
      <p className={sub}>Small tools that answer one question each. They run in your browser, they ask for no email address, and two of the three can tell you not to buy anything — that is deliberate. Dates and rules are checked against Microsoft's own pages; the rule dates live on the <Link className="text-[#1E3A5F] underline" to="/microsoft-licensing-rules">licensing rules tracker</Link>.</p>
      <div className="grid gap-4">
        {tools.map((x) => (
          <Link key={x.to} to={x.to} className={card + " block hover:border-[#1E3A5F] transition"}>
            <p className="font-bold mb-1">{x.t}</p>
            <p className="text-sm text-[#6e6e73] leading-relaxed">{x.d}</p>
          </Link>
        ))}
      </div>
      <p className="text-xs text-[#6e6e73] mt-8">Stuck on something the tools do not cover? The <Link className="text-[#1E3A5F] underline" to="/blog/windows-activation-guides">activation guides hub</Link> collects the long versions, and <Link className="text-[#1E3A5F] underline" to="/support">support</Link> answers the rest.</p>
    </main>
  );
}

interface CodeEntry { code: string; title: string; meaning: string; next: string; wont: string; slug: string }
const CODES: CodeEntry[] = [
  { code: "0xC004C003", title: "Key blocked", meaning: "Microsoft says this key is not valid: a key used, or attempted, on multiple devices is marked not valid (for a MAK, the activation server reports it as blocked).", next: "Run the Activation troubleshooter once (Settings, System, Activation, Troubleshoot). If it stays, the key itself is the problem: ask the seller for a different key unique to this PC, or a refund; if Windows came preinstalled and this appears on first start, contact the device manufacturer. If it came from us, contact support with your order number.", wont: "Rearm, registry edits and activation scripts will not unblock a server-blocked key.", slug: "windows-activation-error-0xc004c003-key-blocked-fix" },
  { code: "0xC004C008", title: "Unlock limit / hardware change", meaning: "The key has been activated on more hardware than its licence allows, or the motherboard changed under a licence bound to the old board. Common after a motherboard replacement with an OEM key.", next: "If you only reinstalled on the same motherboard, run the Activation troubleshooter, then phone activation (SLUI 04 — not available on Pro Education or Pro for Workstations, which activate online only). If the motherboard is new and the key is OEM, the licence stayed with the old board — you need a new key for the new board.", wont: "Rearm does not reset the hardware binding; it only extends the grace timer on an unactivated install.", slug: "windows-activation-error-0xc004c008-after-motherboard-replacement" },
  { code: "0xC004C060", title: "Key cannot be used to activate Windows", meaning: "Microsoft groups this code with keys that cannot be used to activate Windows. Two other causes are in the same group: the activation servers were busy after an upgrade, or a free-upgrade copy was not reactivated after a reinstall.", next: "If you have just upgraded or reinstalled, wait a while and select Activate again before buying anything. If it persists, verify the key channel with slmgr /dlv, then go back to the seller for a different key. A key that cannot be used is a seller problem, not a settings problem.", wont: "Changing DNS, time zone or region does not clear it; and if the cause was busy servers, a new key bought in a hurry fixes nothing.", slug: "windows-key-blocked-0xc004c060-fix" },
  { code: "0xC004F034", title: "Edition mismatch", meaning: "Microsoft lists two causes: an invalid product key, or a key for a different version or edition of Windows than the one installed — a Pro key on a Home install, or the reverse. The key itself may be perfectly good.", next: "Check Settings, System, About for the installed edition, and re-enter the key exactly. Then either install the edition the key belongs to, or get a key for the edition you have. Moving up an edition (Home to Pro) with a matching key is an in-place upgrade; moving down (Pro to Home) means reinstalling the lower edition.", wont: "Forcing the key with slmgr /ipk does not convert editions; it just fails with the same code.", slug: "windows-activation-error-0xc004f034-edition-mismatch-fix" },
  { code: "0xC004F050", title: "Key not valid for this install", meaning: "The product key is invalid. Microsoft names a typo, or a Beta key used on a generally available release; the same code also sits in the group for keys that cannot be used, busy activation servers after an upgrade, and free-upgrade copies not reactivated after a reinstall.", next: "Check every character — if you pasted, make sure the clipboard did not turn hyphens into em dashes — and confirm the key matches this version of Windows and is a product key, not an order number. If you have just upgraded, wait and select Activate again. Edition mismatch is a different code (0xC004F034), so check the edition too before buying.", wont: "Repeated attempts do not wear the server down; three careful checks beat thirty retries.", slug: "windows-activation-error-0xc004f050-key-not-working-fix" },
  { code: "0xC004F074", title: "KMS server unreachable", meaning: "No KMS host could be contacted: this PC is configured to activate against an organisation's KMS host and cannot reach it — typical after leaving a company network, a reimage, or a VPN change. Microsoft also lists an Enterprise key entered on Home or Pro as a cause of this code. It says nothing about whether a retail or OEM key would work.", next: "If the PC still belongs to that organisation, reconnect to its network or VPN and activate again. If it is now your own PC, it needs its own licence: install a retail or OEM key and Windows leaves KMS mode.", wont: "Pointing the PC at a public KMS server you found online is not a licence and usually stops working within 180 days.", slug: "windows-activation-error-0xc004f074-kms-unreachable-fix" },
];

export function ErrorCodeLookupPage() {
  const [q, setQ] = useState("");
  const norm = q.trim().toUpperCase().replace(/[\s-]/g, "").replace(/^0X/, "");
  const hit = useMemo(() => CODES.find((c) => c.code.toUpperCase().replace(/^0X/, "") === norm), [norm]);
  const partial = useMemo(() => (norm.length >= 4 ? CODES.filter((c) => c.code.toUpperCase().includes(norm)) : []), [norm]);
  return (
    <main className={wrap}>
      <p className="text-xs text-[#6e6e73] mb-2"><Link className="underline" to="/tools">Tools</Link> / Error code lookup</p>
      <h1 className={h1}>Activation error code lookup</h1>
      <p className={sub}>Type the code exactly as Windows showed it, for example 0xC004F074. You get what it means, the next step, and — because it saves people money — what will not fix it.</p>
      <label className="text-xs font-medium text-[#6e6e73] block mb-1" htmlFor="code-input">Error code</label>
      <input id="code-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="0xC004F074"
        className="w-full max-w-md p-3 border border-[#e8e8ed] rounded-xl text-sm font-mono bg-white" />
      <div className="flex flex-wrap gap-2 mt-3">
        {CODES.map((c) => <button key={c.code} className={optBtn(hit?.code === c.code || partial.some((x) => x.code === c.code))} onClick={() => setQ(c.code)}>{c.code}</button>)}
      </div>
      {hit ? (
        <section className={card + " mt-8"}>
          <h2 className="text-xl font-bold mb-2">{hit.code} — {hit.title}</h2>
          <p className="text-sm leading-relaxed mb-3"><strong>What it means.</strong> {hit.meaning}</p>
          <p className="text-sm leading-relaxed mb-3"><strong>Next step.</strong> {hit.next}</p>
          <p className="text-sm leading-relaxed mb-4"><strong>What won't fix it.</strong> {hit.wont}</p>
          <p className="text-sm">Long version: <Link className="text-[#1E3A5F] underline" to={`/blog/${hit.slug}`}>the full {hit.code} guide</Link>. Still stuck after that? <Link className="text-[#1E3A5F] underline" to="/support">Ask support</Link> with the code and your edition.</p>
        </section>
      ) : norm.length >= 4 ? (
        <section className={card + " mt-8"}>
          <h2 className="text-lg font-bold mb-2">No exact match in this tool</h2>
          <p className="text-sm text-[#6e6e73] leading-relaxed mb-3">This lookup covers the six codes our guides cover in depth. {partial.length > 0 ? "Close matches are highlighted above. " : ""}For anything else, start with the <Link className="text-[#1E3A5F] underline" to="/blog/windows-activation-error-codes-complete-fix-index">complete error-code index</Link> — and do not buy a new key until you know whether the old one is blocked, mismatched, or just pointing at a KMS server that is no longer there. Those are three different problems with three different costs.</p>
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
      verdict = pcs === "several" ? "Retail licence, one per PC" : "Retail licence";
      why = "You plan to change the motherboard or move the licence to another PC. A Retail licence is the one that allows transfer to new hardware; an OEM licence is bound to the first motherboard and stays with it. Straight answer on sourcing: this catalog does not list transferable Retail Windows keys, so buy Retail from a seller who lists it as Retail, or from the Microsoft Store — an OEM key is not a substitute.";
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
      <p className="text-sm font-bold mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">{opts.map(([v, t]) => <button key={v} className={optBtn(val === v)} onClick={() => set(v)}>{t}</button>)}</div>
    </div>
  );
  return (
    <main className={wrap}>
      <p className="text-xs text-[#6e6e73] mb-2"><Link className="underline" to="/tools">Tools</Link> / Licence chooser</p>
      <h1 className={h1}>Which licence type fits?</h1>
      <p className={sub}>OEM, Retail and Volume differ in binding and transfer rules, not in the Windows you get. Three questions, answered honestly — including the case where the right answer is a Volume agreement we do not sell.</p>
      <Q label="1. How many PCs?" val={pcs} set={setPcs} opts={[["one", "One PC"], ["several", "Several PCs (a team, a lab, a small office)"], ["fleet", "A fleet we manage centrally"]]} />
      <Q label="2. Will the motherboard be replaced during this PC's life?" val={board} set={setBoard} opts={[["no", "No — the board stays"], ["yes", "Yes, or I upgrade boards often"]]} />
      <Q label="3. Do you want to move this licence to a different PC later?" val={move} set={setMove} opts={[["no", "No"], ["yes", "Yes — the licence should outlive this PC"]]} />
      {done && (
        <section className={card + " mt-4"}>
          <h2 className="text-xl font-bold mb-2">{verdict}</h2>
          <p className="text-sm leading-relaxed mb-3">{why}</p>
          <p className="text-sm leading-relaxed mb-4"><strong>The limit to know first:</strong> {wont}</p>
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
    else if (os === "ltsc") { verdict = "Check your LTSC date first"; why = "LTSC editions do not follow the 14 October 2025 date. Windows 10 Enterprise LTSC 2021 runs to 12 January 2027, and IoT Enterprise LTSC 2021 to 13 January 2032. Enrolling an LTSC PC in regular ESU is paying for cover it may already have; Enterprise LTSC 2021 has its own ESU option after its date."; }
    else if (upgrade === "yes") { verdict = "Upgrade to Windows 11 — ESU is the second choice"; why = "If the PC meets Windows 11 requirements, the upgrade is the route Microsoft recommends and it ends the ESU question entirely. ESU buys time on Windows 10; it adds no features and does not make an old PC younger."; }
    else if (use === "business" || joined === "yes") { verdict = "Commercial ESU through Volume Licensing"; why = "Consumer ESU excludes commercial use, kiosk mode, and domain-joined, Microsoft Entra joined or MDM-managed devices (Entra registered devices can still use consumer ESU). Organisations buy ESU by the year through Volume Licensing, for up to three years after 14 October 2025, and later years require paying for the earlier ones too. The PC must be on Windows 10 version 22H2."; }
    else { verdict = joined === "unsure" ? "Consumer ESU — only if the PC is not joined or managed" : "Consumer ESU fits"; why = "A home PC on Windows 10 version 22H2 (Home, Pro, Pro Education or Pro for Workstations), not domain-joined, Entra joined, MDM-managed or in kiosk mode, can enrol in consumer ESU and receive critical and important security updates until 12 October 2027. You also need the latest updates including the ESU Licensing Preparation Package, and a Microsoft account with administrator rights on the PC. One enrolment covers up to 10 devices on that account. It covers security fixes only — no features, no general technical support."; }
  }
  const Q = ({ label, val, set, opts }: { label: string; val: string; set: (v: string) => void; opts: [string, string][] }) => (
    <div className="mb-6">
      <p className="text-sm font-bold mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">{opts.map(([v, t]) => <button key={v} className={optBtn(val === v)} onClick={() => set(v)}>{t}</button>)}</div>
    </div>
  );
  return (
    <main className={wrap}>
      <p className="text-xs text-[#6e6e73] mb-2"><Link className="underline" to="/tools">Tools</Link> / ESU checker</p>
      <h1 className={h1}>Windows 10 ESU eligibility check</h1>
      <p className={sub}>Windows 10 support ended on 14 October 2025. Extended Security Updates (ESU) keep security fixes coming on enrolled PCs — consumer enrolment runs to 12 October 2027, commercial cover up to three years past end of support. Four questions sort out which route is actually yours. Source: <a className="text-[#1E3A5F] underline" href="https://learn.microsoft.com/en-us/windows/whats-new/extended-security-updates" target="_blank" rel="noreferrer">Microsoft Learn, ESU program for Windows 10</a>.</p>
      <Q label="1. What is the PC running?" val={os} set={setOs} opts={[["win10", "Windows 10, version 22H2 (Home, Pro, Enterprise or Education)"], ["ltsc", "Windows 10 LTSC / IoT Enterprise"], ["win11", "Windows 11 already"]]} />
      <Q label="2. How is the PC used?" val={use} set={setUse} opts={[["home", "At home, personal use"], ["business", "For a business or organisation"]]} />
      <Q label="3. Is it domain-joined, Microsoft Entra joined, or managed by MDM/Intune?" val={joined} set={setJoined} opts={[["no", "No"], ["yes", "Yes"], ["unsure", "Not sure"]]} />
      <Q label="4. Does the PC meet Windows 11 requirements?" val={upgrade} set={setUpgrade} opts={[["yes", "Yes"], ["no", "No — hardware is too old"], ["unsure", "Not sure"]]} />
      {done && (
        <section className={card + " mt-4"}>
          <h2 className="text-xl font-bold mb-2">{verdict}</h2>
          <p className="text-sm leading-relaxed mb-3">{why}</p>
          {(joined === "unsure" || upgrade === "unsure") && <p className="text-sm leading-relaxed mb-3">You answered "not sure" — that answer changes the route, so check before enrolling: Settings, Accounts, Access work or school shows joined/managed state, and Microsoft's PC Health Check app answers the Windows 11 question.</p>}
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
