import { useState } from "react";
import { SITE } from "../site-config";
import { FieldRows } from "../components/R9";

export default function LicensingPage() {
  const [active, setActive] = useState(0);
  const sections = [
    { id: "s1", title: "Catalog scope" },
    { id: "s2", title: "OEM" },
    { id: "s3", title: "Retail" },
    { id: "s4", title: "Volume" },
    { id: "s5", title: "IoT Enterprise" },
    { id: "s6", title: "Activation" },
    { id: "s7", title: "Usage" },
    { id: "s8", title: "Audits" },
    { id: "s9", title: "Channel keys" },
    { id: "s10", title: "Ask first" },
  ];
  return (
    <div className="bg-[#f5f5f7] text-[#1d1d1f] antialiased min-h-screen">
      <div className="bg-[#1E3A5F] text-white px-6 sm:px-12 pt-16 pb-14 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-3 py-1 text-xs font-medium mb-4">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            Last updated: December 30, 2026
          </div>
          <h1 className="text-[32px] sm:text-[35px] lg:text-5xl leading-[1.08] font-bold tracking-tight mb-4" style={{ color: "#fff" }}>Licensing Terms</h1>
          <p className="text-lg font-light max-w-2xl mx-auto text-white/85">OEM, Retail and Volume explained — and which of them this catalog actually sells.</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-24 bg-white rounded-2xl border border-[#e8e8ed] p-4 shadow-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-[#6e6e73] mb-3 px-2">On this page</div>
            <nav className="space-y-0.5 max-h-[70vh] overflow-auto pr-1">
              {sections.map(function(s:any,i:number){return(
                <a key={s.id} href={"#"+s.id} onClick={function(){setActive(i)}}
                   className={"block text-xs px-3 py-2 rounded-lg transition-colors "+(i===active?"bg-[#1E3A5F]/10 text-[#1E3A5F] font-semibold":"text-[#6e6e73] hover:text-[#1d1d1f]")}>{s.title}</a>
              );})}
            </nav>
          </div>
        </aside>
        <div className="ks-card bg-white p-6 sm:p-10">
          <div className="text-[15.5px] text-[#33475E] leading-[1.75]">
            <FieldRows rows={[["Sold here","OEM Windows, perpetual Office, IoT and Server/SQL for fixed devices"],["Not sold here","Transferable Retail Windows, Microsoft 365 subscriptions, Volume agreements"],["If they differ","Microsoft licence terms govern over this page"]]} />
            <section id="s1" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">1</span>
                <h2 className="text-xl font-bold text-[#0A1628] pt-0.5">What this catalog sells</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Start with the honest part. This catalog sells OEM Windows keys (including listings marked Microsoft Direct OEM), perpetual Office 2019/2021 keys for one PC each, and IoT Enterprise and Server/SQL licences for fixed-purpose devices. It does not list transferable Retail Windows keys. No Microsoft 365 subscriptions either. And no Volume Licensing agreements. Retail and Volume are explained below because buyers compare against them when choosing, not because either of them is in the cart here.</p>
              <p className="mb-3 last:mb-0 pl-10">Every product is also subject to the Microsoft licence terms for that edition. Where this page and Microsoft's terms differ, Microsoft's terms govern. They govern your use of the software, full stop.</p>
              <p className="mb-3 last:mb-0 pl-10">Two shortcuts before the detail: the <a href="/microsoft-licensing-rules" className="text-[#1E3A5F] underline">Microsoft licensing rules tracker</a> lists the current rule and support dates in one place, and the <a href="/tools/license-chooser" className="text-[#1E3A5F] underline">licence chooser</a> answers OEM, Retail or volume from three questions about your machine.</p>
            </section>
            <section id="s2" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">2</span>
                <h2 className="text-xl font-bold text-[#0A1628] pt-0.5">OEM Licenses</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">OEM is the licence our Windows Home and Pro keys carry. It activates one PC and binds to that machine's motherboard. Reinstall Windows on the same board as often as you like. Replace the board, though, and the licence does not follow you. That single limit is why OEM costs less than Retail, and it is the right trade for a PC you will keep as-is for years — and the wrong one for a build you upgrade often.</p>
              <p className="mb-3 last:mb-0 pl-10">Listings marked Microsoft Direct OEM are still OEM licences; the difference is delivery, because the key arrives with a screenshot of the Microsoft order attached. It does not make the key transferable, and it does not add Microsoft phone support.</p>
            </section>
            <section id="s3" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">3</span>
                <h2 className="text-xl font-bold text-[#0A1628] pt-0.5">Retail Licenses</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Retail (Full Packaged Product) is the transferable licence: one PC at a time, but you may move it to a replacement machine under Microsoft's terms, and it is the version sold through the Microsoft Store. We do not list Retail Windows keys in this catalog, at any price. If moving Windows between machines is part of your plan, buy Retail from a seller who lists it as Retail — an OEM key at a lower price is not a substitute, whatever the listing implies.</p>
            </section>
            <section id="s4" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">4</span>
                <h2 className="text-xl font-bold text-[#0A1628] pt-0.5">Volume Licensing</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Volume Licensing is an agreement between an organisation and Microsoft: central administration, deployment rights and programme terms, usually with minimum quantities attached. A bulk order here is not that. When a business buys 50 keys from KeyStarter, it receives 50 individual licences of the type quoted (OEM, perpetual Office, IoT), an invoice and a delivery record. If your organisation needs agreement rights — reimaging rights, downgrade rights across a fleet, central activation — that is a Volume conversation with Microsoft or its resellers, and our quote will say so instead of dressing OEM keys up as one.</p>
            </section>
            <section id="s5" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">5</span>
                <h2 className="text-xl font-bold text-[#0A1628] pt-0.5">IoT Enterprise Licenses</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">IoT Enterprise LTSC is for devices with one job: kiosks, POS terminals, signage, medical and industrial hardware. The LTSC baseline freezes features and takes security servicing, which is the point — the device should not change underneath the application. Licences are device-bound. They are tiered by hardware class: Entry, Value, High End. Our listings ship as physical stickers. It is not a cheaper desktop Windows. Use it as one and you invite licence trouble and driver trouble alike.</p>
              <p className="mb-3 last:mb-0 pl-10">Office 2019/2021 Professional Plus keys here are perpetual: paid once, one Windows PC per key, no subscription, no Microsoft 365 cloud services, and a 2019 key does not activate Office 2021, nor the reverse. Server IoT and SQL Server Runtime listings follow the same device logic; client access licences (CALs), where your deployment needs them, are separate unless the product page states otherwise.</p>
            </section>
            <section id="s6" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">6</span>
                <h2 className="text-xl font-bold text-[#0A1628] pt-0.5">Activation</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Match the edition first. Home keys activate Home installs. Pro keys activate Pro. Get it wrong and the error code looks exactly like a bad key. Windows activation needs an internet connection. Office perpetual keys redeem through Microsoft's setup page, with a Microsoft account. IoT sticker products follow the deployment instructions sent with the order.</p>
            </section>
            <section id="s7" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">7</span>
                <h2 className="text-xl font-bold text-[#0A1628] pt-0.5">Usage Rights</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">One key, one device, within the edition and tier you bought — unless the listing is an explicit multi-PC pack or bundle. Reselling or redistributing keys outside Microsoft's terms for that licence type is not permitted; approved resellers here agree to present themselves as independent resellers, not as Microsoft.</p>
            </section>
            <section id="s8" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">8</span>
                <h2 className="text-xl font-bold text-[#0A1628] pt-0.5">Records and Reviews</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Keep the invoice and delivery record with your licence file. Together they show what was supplied. In what quantity. And when. Those are the first three questions any licence review asks. They do not convert the licence type: an OEM seat stays OEM on paper, which is exactly why the type is stated before checkout rather than discovered during a review.</p>
            </section>
            <section id="s9" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">9</span>
                <h2 className="text-xl font-bold text-[#0A1628] pt-0.5">Channel keys to avoid</h2>
              </div>
              <p className="mb-4 pl-10">Some cheap keys are labels or serials separated from the product they shipped with. They may activate today. Tomorrow they can still leave you with no defensible paperwork. The pictures below show what that looks like next to a properly supplied licence.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-10">
                <div className="rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-5">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#fef3c7] text-[#b45309] mb-3">Separated Labels / Channel Keys</span>
                  <ul className="list-disc ml-4 space-y-1 text-xs text-[#515154]">
                    <li>No certificate or licence identifier to file</li>
                    <li>Updates and after-sales support are not guaranteed</li>
                    <li>Often sold as labels or serial numbers separated from the product</li>
                  </ul>
                  <div className="grid grid-cols-2 gap-2 mt-4">
                    <div className="rounded-xl border border-[#e8e8ed] overflow-hidden bg-white aspect-[4/3]"><img src="/assets/images/about/licensing/unofficial-iot.webp" alt="Unofficial key label example" className="w-full h-full object-contain" loading="lazy" /></div>
                    <div className="rounded-xl border border-[#e8e8ed] overflow-hidden bg-white aspect-[4/3]"><img src="/assets/images/about/licensing/unofficial-win11.webp" alt="Unofficial key label example" className="w-full h-full object-contain" loading="lazy" /></div>
                  </div>
                </div>
                <div className="rounded-2xl border border-[#a7f3d0] bg-[#ecfdf5] p-5">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#d1fae5] text-[#0e9f6e] mb-3">Properly Licensed Product</span>
                  <ul className="list-disc ml-4 space-y-1 text-xs text-[#515154]">
                    <li>Certificate and markings that match the product</li>
                    <li>Normal updates and after-sales support</li>
                    <li>Invoice and delivery record you can file</li>
                  </ul>
                  <div className="rounded-xl border border-[#e8e8ed] overflow-hidden bg-white aspect-[4/3] mt-4"><img src="/assets/images/about/licensing/genuine-cert.webp" alt="Genuine certificate example" className="w-full h-full object-contain" loading="lazy" /></div>
                </div>
              </div>
            </section>
            <section id="s10" className="scroll-mt-24 border-b border-[#f5f5f7] last:border-0 pb-6 mb-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-0.5 w-7 h-7 rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F] text-xs font-bold flex items-center justify-center flex-shrink-0">10</span>
                <h2 className="text-xl font-bold text-[#0A1628] pt-0.5">Contact</h2>
              </div>
              <p className="mb-3 last:mb-0 pl-10">Not sure which type fits your machine? Describe the device and how long you will keep it, and we will answer before you pay: {SITE.supportEmail}. If a supplied key will not activate and the fault is not yours, we swap it or return the payment inside 14 days, as the Refund Policy sets out.</p>
            </section>
          </div>
          <div className="mt-8 rounded-2xl bg-[#E8EEF5] border border-[#e8e8ed] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#1E3A5F] text-white flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-[#1d1d1f]">Still weighing licence types?</div>
              <div className="text-xs text-[#6e6e73] mt-0.5">Describe the machine; we answer inside 24 hours.</div>
            </div>
            <a href={"mailto:" + SITE.supportEmail} className="text-xs font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap">{SITE.supportEmail}</a>
          </div>
        </div>
      </div>
    </div>
  );
}
