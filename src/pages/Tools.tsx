import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CtaBand from "../components/CtaBand";
import { FieldRows, CodeAnatomy, CommandBar, SupportLine } from "../components/R9";
import { RouteTrack, IndexRows, BindingMap } from "../components/R10";
import { CropPlate, SnapRail } from "../components/R12";
import { Verdict, Plates } from "../components/R7";

/* Tools hub + three pure-front-end tools (UHC-assets batch, 2026-12-30).
   Facts: error-code meanings match the site's existing error-code guides
   (slugs below); ESU dates from Microsoft Learn; licence rules match the
   product lines as sold here. No price figures anywhere (site rule). */

const trackTool = (tool: string, result: string) => { try { (window as any).gtag?.("event", "tool_complete", { tool_name: tool, tool_result: result }); } catch { /* noop */ } };
const wrap = "ks-container py-10 md:py-14";
const card = "ks-verdict";
const h1 = "ks-h1 font-bold mb-4";
const sub = "text-[17px] text-[#41546B] leading-relaxed mb-8 max-w-2xl";
const btn = "ks-opt";
const optBtn = (on: boolean) => btn;

export function ToolsHubPage() {
  const tools = [
    { to: "/tools/error-code-lookup", n: "01", t: "Activation error code lookup", d: "Code in → meaning + next step. Before you buy anything.", icon: (<><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>) },
    { to: "/tools/license-chooser", n: "02", t: "Which licence type fits?", d: "Four questions → OEM, Retail or volume. Sometimes: none of ours.", icon: (<><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M6 9v6M18 6a3 3 0 1 0-3 3c0 4-6 3-6 6"/></>) },
    { to: "/tools/esu-checker", n: "03", t: "Windows 10 ESU eligibility check", d: "Support ended 14 Oct 2025. Four questions → your actual route.", icon: (<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></>) },
  ];
  return (
    <main className={wrap}>
      <p className="ks-eyebrow mb-3">Free tools · No email needed · Runs in your browser</p>
      <h1 className={h1}>Tools</h1>
      <div className="lg:grid lg:grid-cols-[1fr_340px] lg:gap-14 lg:items-start">
      <Verdict sub="Nothing to sign up for; each tool runs in your browser, and two of them may tell you not to buy.">Three small tools for the questions we get asked most</Verdict>
      <aside className="hidden lg:block ks-card bg-[#F6F9FC] p-6 mb-8" aria-label="How to pick a tool">
        <p className="ks-eyebrow mb-3">Which one first?</p>
        <ul className="space-y-3 text-[15px] leading-relaxed text-[#33475E]">
          <li><strong className="text-[#0A1628]">Code on screen?</strong> Lookup first.</li>
          <li><strong className="text-[#0A1628]">Buying next?</strong> Licence chooser.</li>
          <li><strong className="text-[#0A1628]">Windows 10?</strong> ESU check before spending.</li>
        </ul>
      </aside>
      </div>
      <p className="ks-eyebrow mb-2"><span className="ks-chapter-num">01</span> Answer one question</p>
      <h2 className="ks-section-title mb-6">The three tools</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {tools.map((x) => (
          <Link key={x.to} to={x.to} className="ks-card ks-spotlight group flex h-full flex-col p-6" data-reveal>
            <p className="text-[17px] font-bold text-[#0A1628] mb-2">{x.t}</p>
            <p className="text-[15px] text-[#33475E] leading-relaxed mb-5">{x.d}</p>
            <span className="ks-slice block mb-5" aria-hidden="true">
              {x.n === "01" && (<span className="flex items-center justify-between gap-2"><span className="ks-mono-num text-[16px] font-semibold text-[#0A1628] bg-white border border-[#C9D6E4] rounded-lg px-3 py-2">0xC004F074</span><span className="ks-chip">KMS unreachable</span></span>)}
              {x.n === "02" && (<span className="flex flex-wrap gap-1.5"><span className="ks-chip !bg-[#0F6CBD] !text-white">OEM</span><span className="ks-chip">Retail</span><span className="ks-chip">Volume</span></span>)}
              {x.n === "03" && (<span className="block text-sm text-[#33475E]"><span className="flex justify-between py-0.5"><span>Windows 10 support</span><strong className="text-[#0A1628]">Ended</strong></span><span className="flex justify-between py-0.5"><span>Consumer ESU</span><strong className="text-[#0A1628]">To Oct 2027</strong></span></span>)}
            </span>
            <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5AA3]">{x.n === "01" ? "Look up a code" : x.n === "02" ? "Answer four questions" : "Check eligibility"} <span aria-hidden="true" className="ks-arrow">→</span></span>
          </Link>
        ))}
      </div>
      <p className="ks-eyebrow mt-14 mb-2"><span className="ks-chapter-num">02</span> The long versions</p>
      <h2 className="ks-section-title mb-6">Guides, rules and a person</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { to: "/microsoft-licensing-rules", n: "04", cta: "See the rule dates", t: "Licensing rules tracker", d: "Rule dates, checked vs Microsoft.", icon: (<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>) },
          { to: "/blog/windows-activation-guides", n: "05", cta: "Read the guides", t: "Activation guides hub", d: "Long versions, by code and problem.", icon: (<><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>) },
          { to: "/support", n: "06", cta: "Ask support", t: "Ask support", d: "Order number + code + screenshot → 24h reply.", icon: (<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>) },
        ].map((x) => (
          <Link key={x.to} to={x.to} className="ks-card group flex h-full flex-col p-6 bg-[#F6F9FC]" data-reveal>
            <p className="text-[17px] font-bold text-[#0A1628] mb-2">{x.t}</p>
            <p className="text-[15px] text-[#33475E] leading-relaxed mb-5">{x.d}</p>
            <span className="ks-slice block mb-5" aria-hidden="true">
              {x.n === "04" && (<span className="flex flex-wrap gap-1.5"><span className="ks-chip">Support dates</span><span className="ks-chip">Binding rules</span><span className="ks-chip">Checked vs Microsoft</span></span>)}
              {x.n === "05" && (<span className="flex flex-wrap gap-1.5"><span className="ks-chip font-mono">0xC004F074</span><span className="ks-chip font-mono">0xC004C003</span><span className="ks-chip">By problem type</span></span>)}
              {x.n === "06" && (<span className="block text-[14px] text-[#33475E]"><span className="flex justify-between border-b border-[#E7EEF6] py-1.5"><span>Order number</span><strong className="text-[#0A1628]">send</strong></span><span className="flex justify-between border-b border-[#E7EEF6] py-1.5"><span>Error code, as shown</span><strong className="text-[#0A1628]">send</strong></span><span className="flex justify-between py-1.5"><span>Screenshot</span><strong className="text-[#0A1628]">24h reply</strong></span></span>)}
            </span>
            <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B5AA3]">{x.cta} <span aria-hidden="true" className="ks-arrow">→</span></span>
          </Link>
        ))}
      </div>
      <div className="mt-14">
      <section className="bg-white"><div className="ks-container py-4"><CropPlate glyph="0x" label="Codes, cropped" rows={[["Copy","Exactly as shown on screen."],["Meaning","Before any remedy or purchase."],["Order","Fix, wait, or buy — in that order."]]} /><SnapRail title="Three tools, one pass" items={[["Error code","Meaning and next step."],["Chooser","Four questions, buy-nothing included."],["ESU check","Whether extended updates apply."],["Then act","Once, with the limit stated."]]} /><BindingMap /><RouteTrack title="DIAGNOSIS ROUTE" stations={[["Read the screen","code, edition, date"],["Run the tool","one answer, with its limit"],["Act once","fix, wait, or buy — in that order"]]} /><IndexRows rows={[["Which licence type fits","Four questions, including buy nothing where that is the answer","/tools/license-chooser"],["Error code on screen","Meaning and next step before a second key","/tools/error-code-lookup"],["Five or more PCs","Written volume quote within 24 hours","/b2b"]]} /></div></section>
      <CtaBand bare eyebrow="Got your answer?" title="Now match the licence to the machine"
        lede="Binding rule first, live price on the card. Told not to buy? That stands too."
        primary={{ label: "Browse products", to: "/products" }}
        secondary={{ label: "Read the guides", to: "/blog" }}
        aside={[
          { k: "Code", v: "Meaning + next step", to: "/tools/error-code-lookup" },
          { k: "Licence", v: "Four questions", to: "/tools/license-chooser" },
          { k: "ESU", v: "Dates, honestly", to: "/tools/esu-checker" },
          { k: "Person", v: "Answer within 24 hours", to: "/support" },
        ]} />
      </div>
    </main>
  );
}

interface CodeEntry { code: string; title: string; meaning: string; next: string; wont: string; slug: string; cta?: [string, string] }
const CODES: CodeEntry[] = [
  { code: "0xC004C003", title: "Key blocked", meaning: "Microsoft says this key is not valid: a key used, or attempted, on multiple devices is marked not valid (for a MAK, the activation server reports it as blocked).", next: "Run the Activation troubleshooter once (Settings, System, Activation, Troubleshoot). If it stays, the key itself is the problem: ask the seller for a different key unique to this PC, or a refund; if Windows came preinstalled and this appears on first start, contact the device manufacturer. If it came from us, contact support with your order number.", wont: "Rearm, registry edits and activation scripts will not unblock a server-blocked key.", slug: "windows-activation-error-0xc004c003-key-blocked-fix" },
  { code: "0xC004C008", title: "Unlock limit / hardware change", meaning: "The key has been activated on more hardware than its licence allows, or the motherboard changed under a licence bound to the old board. Common after a motherboard replacement with an OEM key.", next: "If you only reinstalled on the same motherboard, run the Activation troubleshooter, then phone activation (SLUI 04 — not available on Pro Education or Pro for Workstations, which activate online only). If the motherboard is new and the key is OEM, the licence stayed with the old board — you need a new key for the new board.", wont: "Rearm does not reset the hardware binding; it only extends the grace timer on an unactivated install.", slug: "windows-activation-error-0xc004c008-after-motherboard-replacement", cta: ["See Windows licences for a new board", "/products"] },
  { code: "0xC004C060", title: "Key cannot be used to activate Windows", meaning: "Microsoft groups this code with keys that cannot be used to activate Windows. Two other causes are in the same group: the activation servers were busy after an upgrade, or a free-upgrade copy was not reactivated after a reinstall.", next: "If you have just upgraded or reinstalled, wait a while and select Activate again before buying anything. If it persists, verify the key channel with slmgr /dlv, then go back to the seller for a different key. A key that cannot be used is a seller problem, not a settings problem.", wont: "Changing DNS, time zone or region does not clear it; and if the cause was busy servers, a new key bought in a hurry fixes nothing.", slug: "windows-key-blocked-0xc004c060-fix" },
  { code: "0xC004F034", title: "Edition mismatch", meaning: "Microsoft lists two causes: an invalid product key, or a key for a different version or edition of Windows than the one installed — a Pro key on a Home install, or the reverse. The key itself may be perfectly good.", next: "Check Settings, System, About for the installed edition, and re-enter the key exactly. Then either install the edition the key belongs to, or get a key for the edition you have. Moving up an edition (Home to Pro) with a matching key is an in-place upgrade; moving down (Pro to Home) means reinstalling the lower edition.", wont: "Forcing the key with slmgr /ipk does not convert editions; it just fails with the same code.", slug: "windows-activation-error-0xc004f034-edition-mismatch-fix" },
  { code: "0xC004F050", title: "Key not valid for this install", meaning: "The product key is invalid. Microsoft names a typo, or a Beta key used on a generally available release; the same code also sits in the group for keys that cannot be used, busy activation servers after an upgrade, and free-upgrade copies not reactivated after a reinstall.", next: "Check every character — if you pasted, make sure the clipboard did not turn hyphens into em dashes — and confirm the key matches this version of Windows and is a product key, not an order number. If you have just upgraded, wait and select Activate again. Edition mismatch is a different code (0xC004F034), so check the edition too before buying.", wont: "Repeated attempts do not wear the server down; three careful checks beat thirty retries.", slug: "windows-activation-error-0xc004f050-key-not-working-fix" },
  { code: "0xC004F074", title: "KMS server unreachable", meaning: "No KMS host could be contacted: this PC is configured to activate against an organisation's KMS host and cannot reach it — typical after leaving a company network, a reimage, or a VPN change. Microsoft also lists an Enterprise key entered on Home or Pro as a cause of this code. It says nothing about whether a retail or OEM key would work.", next: "If the PC still belongs to that organisation, reconnect to its network or VPN and activate again. If it is now your own PC, it needs its own licence: install a retail or OEM key and Windows leaves KMS mode.", wont: "Pointing the PC at a public KMS server you found online is not a licence and usually stops working within 180 days.", slug: "windows-activation-error-0xc004f074-kms-unreachable-fix", cta: ["See Windows licences for this PC", "/products"] },
  { code: "0xC004F210", title: "Hardware changed", meaning: "Windows detected a significant hardware change — usually a motherboard replacement — and the digital licence tied to the old hardware no longer matches this PC.", next: "If Windows was linked to your Microsoft account, run the Activation troubleshooter and choose 'I changed hardware on this device recently'. If the old licence was OEM and not linked, it stayed with the old board and this PC needs its own licence.", wont: "Reinstalling Windows does not move an OEM licence to new hardware.", slug: "windows-activation-error-codes-complete-fix-index", cta: ["See Windows licences for this PC", "/products"] },
  { code: "0x8007232B", title: "KMS host not found in DNS", meaning: "This PC is configured for organisation (KMS) activation but DNS has no KMS host record — typical off the company network, or after a volume-licence image was installed on a personal PC.", next: "On a work PC, reconnect to the organisation network or VPN. On your own PC, install your own retail or OEM key; Windows then leaves KMS mode.", wont: "Public KMS servers found online are not a licence.", slug: "windows-activation-error-0x8007007b-kms-fix", cta: ["See Windows licences for this PC", "/products"] },
  { code: "0xC004F200", title: "Non-genuine / activation files changed", meaning: "Microsoft lists this code when activation files are missing or do not match, or a non-genuine copy was installed over a genuine one.", next: "Run the Activation troubleshooter and system file check first. If the install came from an unofficial image, reinstall from Microsoft's official media, then activate with a genuine key.", wont: "Activation scripts make this worse, not better — they are a common cause.", slug: "windows-activation-error-codes-complete-fix-index" },
  { code: "0xC004C004", title: "MAK key blocked", meaning: "The Multiple Activation Key (MAK) used on this PC has been blocked by Microsoft's activation server, usually after use beyond its allowed count.", next: "This is an organisation key problem: ask the organisation or seller for a different key. A personal PC should not be on a MAK at all — it needs its own licence.", wont: "Retrying does not unblock a MAK.", slug: "windows-activation-error-codes-complete-fix-index", cta: ["See Windows licences for this PC", "/products"] },
  { code: "0x8007007B", title: "Filename, directory name or volume label syntax incorrect", meaning: "In activation this usually means the KMS host name is wrong or unreachable, or the product key was entered in a format Windows cannot parse.", next: "Check the key characters first. If this PC came from an organisation image, it is pointing at a KMS host that is not there — on your own PC, install your own key instead.", wont: "Renaming drives or folders does not fix an activation syntax error.", slug: "windows-activation-error-0x8007007b-kms-fix", cta: ["See Windows licences for this PC", "/products"] },
  { code: "0x80070422", title: "Software Protection service disabled", meaning: "The Windows Software Protection service (sppsvc), which activation depends on, is disabled or cannot start — often after 'optimisation' tools or malware changed service settings.", next: "Set the Software Protection service back to Automatic (Delayed Start) in services.msc, restart, then activate again. No new key is needed for this code.", wont: "Buying a new key does not restart a disabled service.", slug: "windows-activation-error-0x80070422-service-disabled-fix" },
  { code: "0xC004F025", title: "MAK activation limit exceeded", meaning: "The Multiple Activation Key has reached the number of activations Microsoft allows for it.", next: "Organisation keys are the organisation's to extend or replace. If this is your own PC, it needs its own licence rather than a shared MAK.", wont: "Phone activation does not raise a MAK limit.", slug: "windows-activation-error-codes-complete-fix-index", cta: ["See Windows licences for this PC", "/products"] },
  { code: "0xC004F06C", title: "Clock / timestamp mismatch", meaning: "The PC clock differs too much from the activation server's time, so the activation request is rejected as out of date.", next: "Sync the clock (Settings, Time & language, Date & time, Sync now), check the time zone, then activate again. No new key is needed.", wont: "A new key fails the same way until the clock is right.", slug: "windows-activation-error-codes-complete-fix-index" },
];

export function ErrorCodeLookupPage() {
  const [q, setQ] = useState("");
  const raw = q.trim().toUpperCase().replace(/[\s-]/g, "").replace(/^0X/, "");
  const norm = raw.replace(/O/g, "0").replace(/[IL]/g, "1");
  const KEYWORDS: [string, string][] = [["KMS", "0xC004F074"], ["BLOCKED", "0xC004C003"], ["EDITION", "0xC004F034"], ["MOTHERBOARD", "0xC004C008"], ["HARDWARE", "0xC004F210"], ["DNS", "0x8007232B"], ["SERVICE", "0x80070422"], ["CLOCK", "0xC004F06C"], ["TIME", "0xC004F06C"], ["MAK", "0xC004C004"]];
  const kwHit = useMemo(() => { const k = KEYWORDS.find(([w]) => raw.includes(w)); return k ? CODES.find((c) => c.code === k[1]) : undefined; }, [raw]);
  const hit = useMemo(() => CODES.find((c) => c.code.toUpperCase().replace(/^0X/, "") === norm) || kwHit, [norm, kwHit]);
  const partial = useMemo(() => (norm.length >= 4 ? CODES.filter((c) => c.code.toUpperCase().includes(norm)) : []), [norm]);
  const suggestion = useMemo(() => {
    if (hit || norm.length < 6) return undefined;
    const dist = (a: string, b: string) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); return d[a.length][b.length]; };
    const ranked = CODES.map((c) => ({ c, d: dist(norm, c.code.toUpperCase().replace(/^0X/, "")) })).sort((x, y) => x.d - y.d);
    return ranked[0] && ranked[0].d <= 2 ? ranked[0].c : undefined;
  }, [hit, norm]);
  useEffect(() => { if (hit) trackTool("error-code-lookup", hit.code); }, [hit]);
  return (
    <main className={wrap}>
      <p className="text-sm font-medium text-[#41546B] mb-3"><Link className="underline" to="/tools">Tools</Link> / Error code lookup</p>
      <h1 className={h1}>Activation error code lookup</h1>
      <p className={sub}>Type the code exactly as Windows showed it, for example 0xC004F074. You get what it means, the next step, and — because it saves people money — what will not fix it.</p>
      <CodeAnatomy code={hit ? hit.code : "0xC004F074"} />
      <label className="ks-label" htmlFor="code-input">Error code</label>
      <input id="code-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="0xC004F074"
        className="ks-field ks-code-input ks-mono-num w-full max-w-md" />
      <div className="flex flex-wrap gap-2 mt-3">
        {CODES.map((c) => <button key={c.code} className={optBtn(hit?.code === c.code || partial.some((x) => x.code === c.code))} aria-pressed={hit?.code === c.code || partial.some((x) => x.code === c.code)} onClick={() => setQ(c.code)}>{c.code}</button>)}
      </div>
      {hit ? (
        <section className={card + " mt-8"}>
          <p className="ks-eyebrow mb-2">Result for the code you entered</p><h2 className="text-2xl font-bold text-[#0A1628] mb-3"><span className="ks-mono-num">{hit.code}</span> — {hit.title}</h2>
          <FieldRows rows={[["What it means", hit.meaning], ["Next step", hit.next], ["What won't fix it", hit.wont]]} />
          <CommandBar cmd={"Error " + hit.code + " — " + hit.title} note="Copy this line into a support message so the code arrives exactly as Windows showed it." />
          {hit.cta && <p className="text-sm mb-3"><Link className="text-[#0B5AA3] font-semibold underline" to={hit.cta[1]}>{hit.cta[0]} →</Link></p>}
          <p className="text-sm">Long version: <Link className="text-[#1E3A5F] underline" to={`/blog/${hit.slug}`}>the full {hit.code} guide</Link>. Still stuck after that? <Link className="text-[#1E3A5F] underline" to="/support">Ask support</Link> with the code and your edition.</p>
        </section>
      ) : norm.length >= 4 ? (
        <section className={card + " mt-8"}>
          <p className="ks-eyebrow mb-2">No exact match</p><h2 className="text-2xl font-bold text-[#0A1628] mb-3">No exact match in this tool</h2>
          <p className="text-[15.5px] text-[#33475E] leading-[1.7] mb-3 max-w-[68ch]">This lookup covers the fourteen codes people hit most. {suggestion ? <>Did you mean <button className="text-[#0B5AA3] font-semibold underline" onClick={() => setQ(suggestion.code)}>{suggestion.code}</button>? </> : partial.length > 0 ? "Close matches are highlighted above. " : ""}For anything else, start with the <Link className="text-[#1E3A5F] underline" to="/blog/windows-activation-error-codes-complete-fix-index">complete error-code index</Link> — and do not buy a new key until you know whether the old one is blocked, mismatched, or just pointing at a KMS server that is no longer there. Those are three different problems with three different costs.</p>
        </section>
      ) : (
        <section className="mt-10 max-w-3xl" aria-label="Codes people hit most">
          <h2 className="text-xl font-bold text-[#0A1628] mb-2">The codes people hit most</h2>
          <FieldRows rows={CODES.slice(0, 5).map((c) => [c.code, c.title] as [string, string])} />
          <p className="text-sm text-[#41546B]">Tap a code above, or type yours. Fourteen codes are covered here; the rest are in the complete index.</p>
        </section>
      )}
    </main>
  );
}

export function LicenseChooserPage() {
  const [pre, setPre] = useState("");
  const [pcs, setPcs] = useState("");
  const [board, setBoard] = useState("");
  const [move, setMove] = useState("");
  const done = pre && (pre === "yes" || (pcs && board && move));
  let verdict = "", why = "", wont = "", kind = "";
  if (done && pre === "yes") {
    kind = "preinstalled";
    verdict = "You probably do not need to buy anything";
    why = "A brand-name PC that came with Windows already carries an OEM licence bound to its motherboard, usually embedded in the firmware. Reinstalling the same edition of Windows on that PC reactivates against it — no new key. Check Settings, System, Activation: if it says Windows is activated with a digital licence, you are done.";
    wont = "The preinstalled licence covers that PC and that edition only — it does not move to a new motherboard or upgrade Home to Pro by itself.";
  } else if (done) {
    if (pcs === "fleet") {
      kind = "volume"; verdict = "Volume route — talk to us before buying individual keys";
      why = "At fleet scale the question stops being which key and becomes how the estate is managed: agreement rights, imaging, and activation method. A bulk order here is individual OEM, perpetual or IoT licences, not a Microsoft Volume agreement — if your estate needs agreement rights, the written quote will say so rather than sell you the wrong thing.";
      wont = "Individual keys do not become a Volume agreement by buying a lot of them.";
    } else if (move === "yes" || board === "yes") {
      kind = "retail"; verdict = pcs === "several" ? "Retail licence, one per PC" : "Retail licence";
      why = "You plan to change the motherboard or move the licence to another PC. A Retail licence is the one that allows transfer to new hardware; an OEM licence is bound to the first motherboard and stays with it. Straight answer on sourcing: this catalog does not list transferable Retail Windows keys, so buy Retail from a seller who lists it as Retail, or from the Microsoft Store — an OEM key is not a substitute.";
      wont = "An OEM key will not follow you to the new board — that is exactly the 0xC004C008 situation in the error-code lookup.";
    } else if (pcs === "several") {
      kind = "oem-batch"; verdict = "OEM per PC, quoted as a small batch";
      why = "Several PCs, no motherboard swaps planned, no transfers: one OEM licence per motherboard is the straightforward route, and from five keys it is quoted per order on the B2B page instead of bought one at a time.";
      wont = "OEM licences cannot be pooled, split across PCs, or moved later when a board dies out of warranty.";
    } else {
      kind = "oem"; verdict = "OEM licence";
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
  useEffect(() => { if (done && kind) trackTool("license-chooser", kind); }, [done, kind]);
  return (
    <main className={wrap}>
      <p className="text-sm font-medium text-[#41546B] mb-3"><Link className="underline" to="/tools">Tools</Link> / Licence chooser</p>
      <h1 className={h1}>Which licence type fits?</h1>
      <p className={sub}>OEM, Retail and Volume differ in binding and transfer rules, not in the Windows you get. Three questions, answered honestly — including the case where the right answer is a Volume agreement we do not sell.</p>
      <Q label="1. Did this PC come with Windows already installed (a brand-name PC)?" val={pre} set={setPre} opts={[["yes", "Yes — Windows was preinstalled"], ["no", "No — built it, or no Windows on it"]]} />
      {pre !== "yes" && <>
      <Q label="2. How many PCs?" val={pcs} set={setPcs} opts={[["one", "One PC"], ["several", "Several PCs (a team, a lab, a small office)"], ["fleet", "A fleet we manage centrally"]]} />
      <Q label="3. Will the motherboard be replaced during this PC's life?" val={board} set={setBoard} opts={[["no", "No — the board stays"], ["yes", "Yes, or I upgrade boards often"]]} />
      <Q label="4. Do you want to move this licence to a different PC later?" val={move} set={setMove} opts={[["no", "No"], ["yes", "Yes — the licence should outlive this PC"]]} />
      </>}
      {done && (
        <section className={card + " mt-4"}>
          <p className="ks-eyebrow mb-2">Result</p><h2 className="text-2xl font-bold text-[#0A1628] mb-3">{verdict}</h2>
          <FieldRows rows={[["Why this fits", why], ["The limit to know first", wont]]} />
          <p className="text-sm flex flex-wrap gap-4">
            {(kind === "oem" || kind === "oem-batch") && <Link className="text-[#0B5AA3] font-semibold underline" to="/products">See OEM Windows licences →</Link>}
            {(kind === "oem-batch" || kind === "volume") && <Link className="text-[#0B5AA3] font-semibold underline" to="/b2b">Ask for a batch quote →</Link>}
            {kind === "retail" && <span className="text-[#33475E]">Buy Retail from a seller who lists it as Retail, or the Microsoft Store — not from this catalog.</span>}
            {kind === "preinstalled" && <Link className="text-[#0B5AA3] font-semibold underline" to="/tools/error-code-lookup">Activation error instead? Look the code up →</Link>}
            <Link className="text-[#1E3A5F] underline" to="/licensing">How licensing works here</Link>
          </p>
        </section>
      )}
      {!done && (
        <section className="mt-8 max-w-3xl" aria-label="How the three types differ">
          <h2 className="text-xl font-bold text-[#0A1628] mb-2">How the three types differ, before you answer</h2>
          <FieldRows rows={[["OEM", "One PC, stays with its motherboard. Sold here."], ["Retail", "Moves to a different PC later. Not sold here, and the result will say so."], ["Volume", "Centrally managed fleets, through a Volume agreement."]]} />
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
  const [edition, setEdition] = useState("");
  const [prep, setPrep] = useState("");
  const [acct, setAcct] = useState("");
  const done = os && use && joined && upgrade && (os !== "win10" || (edition && prep && acct));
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
      <p className="text-base font-bold text-[#0A1628] mb-3">{label}</p>
      <div className="flex flex-wrap gap-2">{opts.map(([v, t]) => <button key={v} className={optBtn(val === v)} aria-pressed={val === v} onClick={() => set(v)}>{t}</button>)}</div>
    </div>
  );
  useEffect(() => { if (done) trackTool("esu-checker", verdict); }, [done, verdict]);
  return (
    <main className={wrap}>
      <p className="text-sm font-medium text-[#41546B] mb-3"><Link className="underline" to="/tools">Tools</Link> / ESU checker</p>
      <h1 className={h1}>Windows 10 ESU eligibility check</h1>
      <p className={sub}>Windows 10 support ended on 14 October 2025. Extended Security Updates (ESU) keep security fixes coming on enrolled PCs — consumer enrolment runs to 12 October 2027, commercial cover up to three years past end of support. A few questions sort out which route is actually yours. Source: <a className="text-[#1E3A5F] underline" href="https://learn.microsoft.com/en-us/windows/whats-new/extended-security-updates" target="_blank" rel="noreferrer">Microsoft Learn, ESU program for Windows 10</a>.</p>
      <SupportLine />
      <Q label="1. What is the PC running?" val={os} set={setOs} opts={[["win10", "Windows 10, version 22H2 (Home, Pro, Enterprise or Education)"], ["ltsc", "Windows 10 LTSC / IoT Enterprise"], ["win11", "Windows 11 already"]]} />
      <Q label="2. How is the PC used?" val={use} set={setUse} opts={[["home", "At home, personal use"], ["business", "For a business or organisation"]]} />
      <Q label="3. Is it domain-joined, Microsoft Entra joined, or managed by MDM/Intune?" val={joined} set={setJoined} opts={[["no", "No"], ["yes", "Yes"], ["unsure", "Not sure"]]} />
      <Q label="4. Does the PC meet Windows 11 requirements?" val={upgrade} set={setUpgrade} opts={[["yes", "Yes"], ["no", "No — hardware is too old"], ["unsure", "Not sure"]]} />
      {os === "win10" && <>
      <Q label="5. Which edition is installed? (Settings, System, About)" val={edition} set={setEdition} opts={[["consumer", "Home, Pro, Pro Education or Pro for Workstations"], ["enterprise", "Enterprise or Education"], ["unsure", "Not sure"]]} />
      <Q label="6. Is Windows fully updated, including the ESU Licensing Preparation Package (KB5126256)?" val={prep} set={setPrep} opts={[["yes", "Yes — Windows Update says up to date"], ["no", "No, or not checked"]]} />
      <Q label="7. Do you have a Microsoft account with administrator rights on this PC?" val={acct} set={setAcct} opts={[["yes", "Yes"], ["no", "No — local account only"]]} />
      </>}
      {done && (
        <section className={card + " mt-4"}>
          <p className="ks-eyebrow mb-2">Result</p><h2 className="text-2xl font-bold text-[#0A1628] mb-3">{verdict}</h2>
          <FieldRows rows={[["Why", why], ["Dates", "Windows 10 support ended 14 Oct 2025; consumer ESU runs to 12 Oct 2027."]]} />
          {verdict.startsWith("Consumer ESU") && <p className="text-[15.5px] leading-[1.7] text-[#33475E] mb-3 max-w-[68ch]"><strong>How to enrol:</strong> on the PC, open Settings, Update &amp; Security, Windows Update — the ESU enrolment offer appears there once the prerequisites above are met; enrolment is tied to your Microsoft account and covers up to 10 devices. We do not sell consumer ESU; it is enrolled directly with Microsoft.</p>}
          {(joined === "unsure" || upgrade === "unsure" || edition === "unsure") && <p className="text-[15.5px] leading-[1.7] text-[#33475E] mb-3 max-w-[68ch]">You answered "not sure" — that answer changes the route, so check before enrolling: Settings, Accounts, Access work or school shows joined/managed state, and Microsoft's PC Health Check app answers the Windows 11 question.</p>}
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
