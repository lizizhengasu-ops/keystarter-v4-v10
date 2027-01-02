import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CLIENTS } from "../data/clients";
import SoftwarePortfolio from "../components/SoftwarePortfolio";
import { Verdict, Rail, Plates, Timeline, Fold, Cards } from "../components/R7";
import { KeySpecimen, IndexRows, TimeScale, BindingMap } from "../components/R10";
import { CropPlate, SnapRail } from "../components/R12";
import CtaBand from "../components/CtaBand";
import { DeliveryLine, FieldRows } from "../components/R9";

const ADVANTAGES = [
  {
    title: "about.adv1.title",
    text: "about.adv1.text",
  },
  {
    title: "about.adv2.title",
    text: "about.adv2.text",
  },
  {
    title: "about.adv3.title",
    text: "about.adv3.text",
  },
];

const TEAM_ROLES = [
  { role: "about.team.r1.role", desc: "about.team.r1.desc" },
  { role: "about.team.r2.role", desc: "about.team.r2.desc" },
  { role: "about.team.r3.role", desc: "about.team.r3.desc" },
  { role: "about.team.r4.role", desc: "about.team.r4.desc" },
  { role: "about.team.r5.role", desc: "about.team.r5.desc" },
  { role: "about.team.r6.role", desc: "about.team.r6.desc" },
  { role: "about.team.r7.role", desc: "about.team.r7.desc" },
  { role: "about.team.r8.role", desc: "about.team.r8.desc" },
];

const INDUSTRIES = [
  "about.ind1",
  "about.ind2",
  "about.ind3",
  "about.ind4",
  "about.ind5",
  "about.ind6",
  "about.ind7",
  "about.ind8",
  "about.ind9",
  "about.ind10",
  "about.ind11",
  "about.ind12",
];

const ROLE_ICONS = [
  <><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/></>,
  <><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></>,
  <><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="m9 12 2 2 4-4"/></>,
  <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></>,
  <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></>,
  <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  <><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></>,
  <><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/><circle cx="12" cy="12" r="3"/></>,
];
function RoleIcon({ i }) {
  return (
    <svg className="w-6 h-6 text-[#0B5AA3]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ROLE_ICONS[i % ROLE_ICONS.length]}
    </svg>
  );
}
function TeamIcon() {
  return (
    <svg className="w-7 h-7 text-[#1E3A5F]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export default function AboutPage() {
  const { t } = useTranslation();
  const [logosPaused, setLogosPaused] = useState(false);
  return (
    <div className="bg-white text-[#1d1d1f] antialiased">
      <section className="ks-glow border-b border-[#D5E0EC]">
        <div className="ks-container py-10 md:py-14 lg:grid lg:grid-cols-[1fr_340px] lg:gap-14 lg:items-start">
        <div className="min-w-0">
          <p className="ks-eyebrow ks-eyebrow-ink mb-3">About KeyStarter</p>
          <h1 className="ks-h1 font-bold mb-4">{t("about.title")}</h1>
          <p className="text-[#41546B] mb-6 text-lg leading-relaxed max-w-2xl">{t("about.desc")}</p>
          <p className="text-[15px] leading-relaxed text-[#41546B] border-t border-[#D5E0EC] pt-4 max-w-2xl">Listed in <strong className="text-[#0A1628]">Microsoft AppSource</strong>; {t("about.badge_distributor").toLowerCase()} and {t("about.badge_integration").toLowerCase()} work behind the store.</p>
        </div>
        <aside className="hidden lg:block ks-card bg-white p-6" aria-label="The short version">
          <p className="ks-eyebrow mb-4">The short version</p>
          <dl className="text-[15px]">
            {[["Operator","Shenzhen LogiCtech Technology Co., Ltd."],["Catalog","30 listings, licence limits stated up front"],["Delivery","Key by email; stickers ship physically"],["Support","Within 24 hours, Shenzhen (GMT+8)"]].map(([k,v]) => (
              <div key={k} className="py-2.5 border-b border-[#E7EEF6] last:border-0">
                <dt className="font-bold text-[#0A1628]">{k}</dt><dd className="text-[#41546B]">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
        </div>
            </section>

<section aria-labelledby="quick-answer-heading" className="ks-band-surface">
        <div className="ks-container py-12 md:py-14">
          <p className="ks-eyebrow mb-2">In short</p>
          <h2 id="quick-answer-heading" className="text-[26px] sm:text-[30px] font-bold leading-[1.18] text-[#0A1628] mb-3">How an order runs</h2>
          <Verdict>After payment the key arrives by email, usually within 10 minutes</Verdict>
          <DeliveryLine />
          <KeySpecimen note="The whole business is this object, delivered correctly: right edition, right binding, on the record." /><TimeScale /><SnapRail title="How the shop runs" items={[["Right edition","Checked against the machine."],["Right binding","Stated before payment."],["On record","Delivery kept with the order."],["Reachable","Reply within 24 hours."]]} />
          <Rail label="How an order runs" steps={[
            ["Pay", "Card checkout, TLS throughout"],
            ["Key by email", "Usually within 10 minutes"],
            ["Activate", "Edition matched, board bound"],
            ["14-day cover", "Swap or refund if it refuses"],
          ]} />
          <p className="text-[15px] text-[#41546B]">IoT / Server stickers ship physically — timing confirmed by email. Business orders: invoice + delivery record.</p>
          <Fold title="How an order runs, in full">
            <p><strong>Pay, and the key is emailed to the address on your order — usually within 10 minutes.</strong> Sticker products for IoT and Server ship physically instead, and we confirm timing by email. Support answers within 24 hours from Shenzhen (GMT+8), and business orders include an invoice and a delivery record. Dead on arrival? A key that refuses to activate through no fault of yours gets swapped, or the money comes back, within 14 days under the <a href="/refund">refund policy</a>.</p>
          </Fold>
        </div>
      </section>

      <section className="px-6 py-10 md:py-12">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-[1fr_320px] gap-10 items-start">
        <div>
          <p className="ks-eyebrow mb-3">Who answers</p>
          <h2 className="ks-section-title mb-5">A real person, not a ticket queue</h2>
<Verdict sub="Orders, licensing questions and corrections — read by a person, order problems first.">We are in Shenzhen (GMT+8) and reply within 24 hours</Verdict>
          <Plates items={[
            ["2023", "Founded", "Shenzhen LogiCtech Technology Co., Ltd."],
            ["GMT+8", "Timezone", "深圳市络基刻科技有限公司"],
            ["24 h", "Reply", "same Shenzhen day or next morning"],
            ["14 days", "Cover", "replacement or refund"],
          ]} />
          <p className="text-[15.5px] text-[#33475E]">Write to <a href="mailto:admin@keys-starter.com" className="text-[#1E3A5F] font-semibold underline underline-offset-2">admin@keys-starter.com</a> — that person reads it.</p>
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e8e8ed] mt-8">
            <h3 className="text-[17px] font-bold text-[#0A1628] mb-2">Corrections</h3>
            <Rail label="How corrections work" steps={[
              ["Spot it", "Wrong date, loose rule, stale step"],
              ["Email us", "Page address + what you found"],
              ["We check", "Against Microsoft documentation"],
              ["Fixed + reply", "Within 24 hours, either way"],
            ]} />
          </div>
          <Fold title="Who answers, and corrections — in full">
          <div className="space-y-4 text-[15.5px] leading-[1.75] text-[#33475E] max-w-[72ch]">
            <p>
              KeyStarter is run by Shenzhen LogiCtech Technology Co., Ltd. (深圳市络基刻科技有限公司) from
              Shenzhen, China (GMT+8). Orders, licensing questions and corrections are read
              by a real person on our support team — write to{" "}
              <a href="mailto:admin@keys-starter.com" className="text-[#1E3A5F] hover:underline">admin@keys-starter.com</a>{" "}
              and that person reads it. Replies land within 24 hours, Shenzhen time; order
              problems go first.
            </p>
            <p>
              That timezone is worth knowing before you write: a message sent during European or
              American working hours is answered the same Shenzhen day or the next morning, not
              instantly. What we will not do is leave it unanswered — if a key fails to activate
              through no fault of yours, the reply carries a replacement or a refund inside 14 days.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#e8e8ed] mt-8">
            <h3 className="text-[17px] font-bold text-[#0A1628] mb-2">Corrections</h3>
            <p className="text-[15px] leading-relaxed text-[#41546B]">
              Found something wrong on this site — a support date Microsoft has moved, a licensing
              rule stated too loosely, a step that no longer matches the current Windows build?
              Email{" "}
              <a href="mailto:admin@keys-starter.com?subject=Correction%3A%20" className="text-[#1E3A5F] hover:underline">admin@keys-starter.com</a>{" "}
              with the page address and what you found. We check it against Microsoft&rsquo;s
              documentation, fix the page if you are right, and reply within 24 hours (GMT+8)
              either way. Product pages say plainly what each key will not do; if one of those
              lines is wrong, that is exactly the kind of correction we want to hear about.
            </p>
          </div>
          </Fold>
        </div>
        <aside className="ks-card bg-[#F6F9FC] p-6 lg:sticky lg:top-24" aria-label="Operator evidence">
          <p className="ks-eyebrow mb-3">Evidence</p>
          <div className="ks-index">
            <div className="ks-index-row" style={{padding:"10px 0"}}><span className="ks-index-t" style={{fontSize:"14.5px"}}>Operator</span><span className="ks-index-d" style={{fontSize:"14px"}}>Shenzhen LogiCtech Technology Co., Ltd.</span></div>
            <div className="ks-index-row" style={{padding:"10px 0"}}><span className="ks-index-t" style={{fontSize:"14.5px"}}>Email</span><span className="ks-index-d" style={{fontSize:"14px"}}><a href="mailto:admin@keys-starter.com" className="text-[#0B5AA3] font-semibold underline underline-offset-2">admin@keys-starter.com</a></span></div>
            <div className="ks-index-row" style={{padding:"10px 0"}}><span className="ks-index-t" style={{fontSize:"14.5px"}}>Timezone</span><span className="ks-index-d" style={{fontSize:"14px"}}>Shenzhen (GMT+8), replies within 24 hours</span></div>
            <div className="ks-index-row" style={{padding:"10px 0"}}><span className="ks-index-t" style={{fontSize:"14.5px"}}>Refund</span><span className="ks-index-d" style={{fontSize:"14px"}}><a href="/refund" className="text-[#0B5AA3] font-semibold underline underline-offset-2">14-day replacement or refund</a></span></div>
          </div>
        </aside>
        </div>
      </section>

      <section className="px-6 py-10 md:py-12">
        <div className="max-w-4xl mx-auto">
          <p className="ks-eyebrow mb-3">{t("about.whoweare_label")}</p>
          <h2 className="ks-section-title mb-5">{t("about.whoweare_title")}</h2>
<Timeline items={[
            ["2023", "Shenzhen LogiCtech founded", "IT and industry software / hardware integration."],
            ["Store", "KeyStarter opens", "Windows + Office for PCs, IoT for devices, Server/SQL for business."],
            ["Projects", "Integration work", "Device selection, deployment, after-sales — across the vendor lines below."],
            ["Rule", "Limits stated up front", "Wrong licence type is the top reason a key disappoints."],
          ]} />
          <Fold title="What KeyStarter does, in full">
            <p>{t("about.whoweare_p1")}</p>
            <p>{t("about.whoweare_p2")}</p>
          </Fold>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
            {ADVANTAGES.map((item, i) => (
              <div key={item.title} className="ks-card bg-[#F6F9FC] p-5">
                <div className="w-11 h-11 rounded-xl bg-white border border-[#D5E0EC] flex items-center justify-center mb-3">
                  <RoleIcon i={i + 2} />
                </div>
                <h3 className="text-[16.5px] font-bold text-[#0A1628] mb-1.5">{t(item.title)}</h3>
                <p className="text-[14.5px] text-[#41546B] leading-relaxed">{t(item.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-10 md:py-12 bg-white border-y border-[#e8e8ed]">
        <div className="max-w-5xl mx-auto">
          <p className="ks-eyebrow mb-3">{t("about.eco_label")}</p>
          <h2 className="ks-section-title mb-3">{t("about.eco_title")}</h2>
          <p className="text-[15.5px] leading-relaxed text-[#41546B] max-w-2xl mb-8">Microsoft keys in the store; these lines in integration projects.</p>
          <SoftwarePortfolio iconOnly />
        </div>
      </section>

      <section className="px-6 py-10 md:py-12 bg-white border-y border-[#e8e8ed]">
        <div className="max-w-5xl mx-auto">
          <p className="ks-eyebrow mb-3">{t("about.team_label")}</p>
          <h2 className="ks-section-title mb-3">{t("about.team_title")}</h2>
          <p className="text-[15.5px] leading-relaxed text-[#41546B] max-w-2xl mb-8">Split by job. Whoever answers can see your order record.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {TEAM_ROLES.map((item, i) => (
              <div key={item.role} className="bg-white rounded-2xl border border-[#D5E0EC] p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="w-11 h-11 rounded-xl bg-[#E3EEF9] flex items-center justify-center"><RoleIcon i={i} /></span>
                  <span className="ks-num font-mono text-[13px] font-semibold text-[#46586E]" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="text-[16px] font-bold text-[#0A1628] mb-1">{t(item.role)}</h3>
                <p className="text-[14px] text-[#33475E] leading-relaxed">{t(item.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-10 md:py-12">
        <div className="max-w-4xl mx-auto">
          <p className="ks-eyebrow mb-3">{t("about.cert_label")}</p>
          <h2 className="ks-section-title mb-6">{t("about.cert_title")}</h2>
          <div className="ks-card bg-[#F6F9FC] p-6 sm:p-8">
            <p className="text-[15px] leading-relaxed text-[#33475E] max-w-[68ch]">{t("about.cert_desc")}</p>
          </div>
          <figure className="ks-card bg-white p-6 sm:p-8 mt-6">
            <p className="ks-eyebrow mb-2">Evidence</p>
            <h3 className="text-[20px] font-bold text-[#0A1628] mb-4">{t("about.appsource_title")}</h3>
            <div className="rounded-2xl border border-[#D5E0EC] bg-[#F6F9FC] p-3 sm:p-4">
              <img
                src="/assets/images/about/appsource-partner-v3.webp"
                alt="Shenzhen LogiCtech Technology Co., Ltd. listed on Microsoft AppSource partner directory"
                className="ks-clip-img w-full max-w-2xl mx-auto rounded-xl border border-[#E7EEF6]"
                loading="lazy"
              />
            </div>
            <figcaption className="text-[14.5px] leading-relaxed text-[#33475E] mt-4 max-w-[68ch]">{t("about.appsource_desc")}</figcaption>
            <div className="ks-plate grid-cols-1 sm:grid-cols-3 mt-5">
              <div><p className="ks-plate-k">Operator</p><p className="ks-plate-v">Shenzhen LogiCtech</p></div>
              <div><p className="ks-plate-k">Listing</p><p className="ks-plate-v">Microsoft AppSource</p></div>
              <div><p className="ks-plate-k">Scope</p><p className="ks-plate-v">Partner directory entry</p></div>
            </div>
          </figure>
        </div>
      </section>

      <section className="px-6 py-10 md:py-12">
        <div className="max-w-5xl mx-auto">
          <p className="ks-eyebrow mb-3">{t("about.clients_eyebrow")}</p>
          <h2 className="ks-section-title mb-3">{t("about.clients_title")}</h2>
          <p className="text-[15.5px] leading-relaxed text-[#41546B] max-w-2xl mb-8">Past customers. A logo means a past order, not an endorsement.</p>
          <div className={"ks-marquee" + (logosPaused ? " ks-marquee-paused" : "")}>
            <div className="ks-marquee-track">
              {[false, true].map((dup) => (
                <ul key={String(dup)} className="ks-marquee-list" aria-hidden={dup || undefined}>
                  {CLIENTS.map((client) => (
                    <li key={client.name} className="ks-marquee-item">
                      <img src={`/assets/images/about/clients/${client.file}`} alt={dup ? "" : `${client.name} logo`} className="max-h-10 max-w-[140px] object-contain" loading="lazy" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
          <button type="button" onClick={() => setLogosPaused((v) => !v)} aria-pressed={logosPaused}
            className="mt-4 inline-flex min-h-[44px] items-center px-5 rounded-full border border-[#D5E0EC] bg-white text-[14px] font-semibold text-[#0A1628] hover:border-[#0F6CBD] transition">
            {logosPaused ? "Resume logo scroll" : "Pause logo scroll"}
          </button>
        </div>
      </section>

      <section className="px-6 py-10 md:py-12">
        <div className="max-w-4xl mx-auto">
          <p className="ks-eyebrow mb-3">{t("about.industries_label")}</p>
          <h2 className="ks-section-title mb-6">{t("about.industries_title")}</h2>
          <div className="flex flex-wrap gap-2">
            {INDUSTRIES.map((item) => (
              <span key={item} className="px-3 py-1.5 rounded-full text-[13px] font-semibold bg-white border border-[#D5E0EC] text-[#33475E]">
                {t(item)}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-10">
        <div className="max-w-4xl mx-auto ks-plate grid-cols-3">
          <div><p className="ks-plate-k">Catalog</p><p className="ks-num text-[30px] font-bold leading-none text-[#0A1628]">30</p><p className="ks-plate-n">Listings, limits stated up front</p></div>
          <div><p className="ks-plate-k">Volume</p><p className="ks-num text-[30px] font-bold leading-none text-[#0A1628]">5–5,000+</p><p className="ks-plate-n">Seats per order, written quote</p></div>
          <div><p className="ks-plate-k">Support</p><p className="ks-num text-[30px] font-bold leading-none text-[#0A1628]">GMT+8</p><p className="ks-plate-n">Shenzhen base, 24h replies</p></div>
        </div>
      </section>
      <div className="ks-container pb-4"><CropPlate glyph="10′" label="The delivery habit" rows={[["Usually","Key by email in ten minutes."],["Operator","Shenzhen LogiCtech Technology Co., Ltd."],["Timezone","Shenzhen, GMT+8."]]} /><BindingMap /><IndexRows rows={[["Which licence type fits","Four questions, including buy nothing where that is the answer","/tools/license-chooser"],["Error code on screen","Meaning and next step before a second key","/tools/error-code-lookup"],["Five or more PCs","Written volume quote within 24 hours","/b2b"]]} /><h2 className="text-xl font-bold text-[#0A1628] mb-2">Writing to us</h2><FieldRows rows={[["Email","admin@keys-starter.com"],["Timezone","Shenzhen (GMT+8)"],["Reply","Within 24 hours; order problems first"],["Operator","Shenzhen LogiCtech Technology Co., Ltd."]]} /></div>
      <CtaBand eyebrow="Talk to the people behind the keys" title="Questions first, order second"
        lede="A real person in Shenzhen (GMT+8), replies within 24 hours. Or start from the catalog."
        primary={{ label: "Contact support", to: "/support" }}
        secondary={{ label: "Browse products", to: "/products" }}
        aside={[
          { k: "Operator", v: "Shenzhen LogiCtech (GMT+8)" },
          { k: "Catalog", v: "30 listings, limits up front", to: "/products" },
          { k: "Delivery", v: "Key by email; stickers ship" },
          { k: "Cover", v: "14-day replacement or refund", to: "/refund" },
        ]} />
    </div>
  );
}
