// Per-slug SEO content sections + H1 overrides for product pages.
// Keyword families per docs/knowledge-base/03-seo/keyword-optimization-plan-20260915.md:
//   regular SKUs = OEM/buy family, -official SKUs = retail/genuine/official family
//   (anti-cannibalization split, playbook problem N).
// Bodies are HTML strings (internal links styled navy to match site voice).

export const SEO_H1_OVERRIDES: Record<string, string> = {
  "windows-11-pro-official": "Windows 11 Pro Official Key (Genuine Retail)",
};

export const PRODUCT_SEO_SECTIONS: Record<string, { h: string; body: string }[]> = {
  "windows-11-pro": [
    {
      h: "Windows 11 Pro OEM vs Retail: Which One Fits You?",
      body: 'An OEM Windows 11 Pro key activates one PC and stays tied to its motherboard, which makes it the cost-effective pick for the machine you keep. A retail key can move to a new PC later and comes with Microsoft direct-order proof — see the <a href="/product/windows-11-pro-official" class="text-[#152A47] font-semibold">Windows 11 Pro Official (retail) edition</a> if you rebuild or resell PCs. Both unlock the identical Pro feature set: BitLocker, Remote Desktop host, Hyper-V and Group Policy. Still weighing the move up from Home? The <a href="/guide/upgrade-windows-home-to-pro" class="text-[#152A47] font-semibold">Home to Pro upgrade guide</a> walks the whole path.',
    },
    {
      h: "How to Activate Your Windows 11 Pro Key",
      body: 'After checkout the key arrives by email within minutes. Open Settings > System > Activation > Change product key, enter the 25-character key and restart — Windows upgrades and activates in place, keeping your files and apps. The full walkthrough lives in our <a href="/guide/activate-windows-11" class="text-[#152A47] font-semibold">Windows 11 activation guide</a>, and if you are moving up from Home, the <a href="/guide/upgrade-windows-home-to-pro" class="text-[#152A47] font-semibold">Home to Pro upgrade guide</a> covers the edition switch plus fixes for errors 0xc004f050 and 0xc004f069.',
    },
  ],
  "windows-11-pro-official": [
    {
      h: "What Makes This the Official Edition?",
      body: 'This tier is fulfilled as a Microsoft direct order: the key is sourced through official channel stock, and every order includes order documentation plus an activation screenshot so compliance teams can verify provenance. It activates as a genuine retail license — the right choice for business fleets, audits and managed devices — with the same instant email delivery and 14-day money-back guarantee as every KeyStarter order.',
    },
    {
      h: "Retail vs OEM: Transfer and Support Compared",
      body: 'A retail license is not tied to hardware: when you retire a PC you deactivate and move the key to the next machine, which matters across refresh cycles. An OEM key costs less but remains with the first motherboard. Support differs too — retail is the compliance-friendly option for managed environments. Buying for a single keep-forever PC? The <a href="/product/windows-11-pro" class="text-[#152A47] font-semibold">standard Windows 11 Pro OEM edition</a> is the budget pick; choose this official retail tier when transferability and documentation count.',
    },
  ],
  "office-2019-pro-plus": [
    {
      h: "Office 2019 Product Key vs License Key: What You Get",
      body: 'The terms get used interchangeably, and in practice one purchase gives you both: a 25-character product key (the XXXXX-XXXXX-XXXXX-XXXXX-XXXXX string you enter during setup) and the perpetual license it represents — Word, Excel, PowerPoint, Outlook, Access and Publisher on one PC, with no subscription and no expiry. Your key and order email are the license record; keep them and you can reinstall on the same machine any time.',
    },
    {
      h: "How to Activate Office 2019 Professional Plus (Step-by-Step)",
      body: 'Install Office 2019, open any app (Word is easiest), then enter your product key when prompted — activation completes online in seconds. If Office came preinstalled and shows an activation banner instead, use File > Account > Enter Product Key. The full troubleshooting path for unlicensed-product banners lives in our <a href="/guide/activate-office-2019" class="text-[#152A47] font-semibold">Office activation guide</a>, and activation support is included with every KeyStarter order.',
    },
    {
      h: "Office 2019 vs Microsoft 365: Which Is Right for You?",
      body: 'Office 2019 is a one-time purchase that never expires on the PC it activates; Microsoft 365 is a subscription that adds ongoing feature updates and cloud storage. Pick 2019 when you want a fixed cost and the classic desktop apps; pick Microsoft 365 when you need multi-device coverage. Comparing against the next perpetual release? <a href="/product/office-2021-pro-plus" class="text-[#152A47] font-semibold">Office 2021 Professional Plus</a> keeps the same one-time model, and its support ran to October 13, 2026.',
    },
    {
      h: "Does Office 2019 Work on Windows 10 and 11?",
      body: 'Yes — Office 2019 Professional Plus installs and activates on both Windows 10 and Windows 11, including PCs still running Windows 10 after its October 2025 end of support: that deadline applies to Windows itself, not to Office. Upgrading the OS alongside Office? A <a href="/product/windows-10-pro" class="text-[#152A47] font-semibold">Windows 10 Pro key</a> unlocks BitLocker, Remote Desktop host and domain join on the same machine.',
    },
  ],
  "office-2021-pro-plus": [
    {
      h: "Office 2021 Product Key vs License Key: What You Get",
      body: 'One purchase, two things: the 25-character product key (XXXXX-XXXXX-XXXXX-XXXXX-XXXXX) you enter during setup, and the perpetual license behind it — Word, Excel, PowerPoint, Outlook, Access and Publisher on one PC, no subscription, no expiry. Office 2021 support ended on October 13, 2026, so this is a fixed-cost license for a machine that does not need new features or ongoing security updates. Your key and order email are the license record; keep them and you can reinstall on the same machine any time.',
    },
    {
      h: "How to Activate Office 2021 Professional Plus (Step-by-Step)",
      body: 'Install Office 2021, open any app (Word is fastest), then enter your product key when prompted — activation completes online in seconds and the subscription-style sign-in is optional for this edition. If an activation banner appears after a hardware change, File > Account > Enter Product Key re-seats the license. The full troubleshooting path lives in our <a href="/blog/how-to-activate-office-2021-phone" class="text-[#152A47] font-semibold">Office 2021 activation guide</a>, and activation support is included with every KeyStarter order.',
    },
    {
      h: "Office 2021 vs Microsoft 365 vs 2019: Which Is Right for You?",
      body: 'Office 2021 is the one-time purchase whose support ended on October 13, 2026; Microsoft 365 is the subscription that trades a recurring cost for continuous feature updates and multi-device coverage; <a href="/product/office-2019-pro-plus" class="text-[#152A47] font-semibold">Office 2019</a> remains the budget tier for machines that just need the classics. For a new purchase on a PC you plan to keep, compare a supported release first, and choose 2021 only when the classic apps at a fixed cost matter more than ongoing updates. For how the editions line up against the subscription, see our <a href="/blog/office-2024-vs-microsoft-365" class="text-[#152A47] font-semibold">Office vs Microsoft 365 comparison</a>.',
    },
    {
      h: "Does Office 2021 Work on Windows 10 and 11?",
      body: 'Yes — Office 2021 Professional Plus installs and activates on both Windows 10 and Windows 11, and it keeps working on PCs still running Windows 10 after its October 2025 end of support: that deadline applies to Windows itself, not to Office. Pairing it with a Pro edition adds BitLocker, Remote Desktop host and domain join to the same machine — see our <a href="/product/windows-11-pro" class="text-[#152A47] font-semibold">Windows 11 Pro key</a> if you are upgrading the OS alongside Office.',
    },
  ],
  "win-11-iot-2024-entry": [
    {
      h: "Windows 11 IoT Enterprise LTSC 2024 Price & Buying Guide",
      body: 'The price of this Windows 11 IoT Enterprise LTSC 2024 Entry key is shown live at the top of this page and confirmed again at checkout — one per-device OEM license, no subscription and no renewals across the full 10-year LTSC support lifecycle. Add it to your cart or use Buy Now and the key arrives by email within minutes, with activation support and the same money-back guarantee as every KeyStarter order. Want the full context before you order? The <a href="/blog/windows-iot-enterprise-vs-windows-11-pro" class="text-[#152A47] font-semibold">Windows 11 IoT Enterprise LTSC price &amp; buying guide</a> inside our IoT Enterprise vs Windows 11 Pro comparison covers licensing, servicing and which tier fits your device, and the <a href="/blog/how-to-install-windows-11-iot-ltsc-2024" class="text-[#152A47] font-semibold">Windows 11 IoT LTSC 2024 install guide</a> walks installation and activation step by step.',
    },
  ],
};

// Per-SKU fit notes (2026-12-29 de-templatize): who each SKU is for,
// license binding and support caveat. Rendered as a section on every
// product page and as the Quick Answer fit sentence.
export const PRODUCT_FIT_NOTES: Record<string, string> = {
  "windows-11-pro": "Built for a PC you keep: BitLocker, Remote Desktop host, Hyper-V and Group Policy on top of Home, with an OEM license that stays with this motherboard. Skip it if the license must move to your next build, and choose the Official retail tier instead.",
  "windows-11-pro-official": "The retail tier for buyers who need transfer rights and order documentation for compliance files. Same Pro feature set as the OEM edition, without the device binding, so it suits refresh cycles and managed fleets.",
  "windows-11-home": "The personal-PC edition: full Windows 11 for browsing, office work and gaming, without Pro management features. Choose it when nobody needs to connect into this machine or enforce encryption policy on it.",
  "windows-11-home-official": "Home edition with retail transfer rights and Microsoft order documentation. It fits a family PC that may be replaced while the license carries over, where Pro features would sit unused.",
  "windows-10-pro": "For hardware that cannot move to Windows 11 or must stay on Windows 10 for a specific application. Windows 10 support ended on October 14, 2025, so plan on ESU enrollment or a migration path rather than treating this as a long-term desktop.",
  "windows-10-pro-official": "Retail-tier Windows 10 Pro with order documentation, for a legacy machine that still needs BitLocker or domain join. Support for Windows 10 ended on October 14, 2025, so the value here is compatibility, not longevity.",
  "windows-10-home": "A low-cost license for an older PC that only needs to stay legal and usable. Windows 10 support ended on October 14, 2025, so check ESU eligibility or a Windows 11 upgrade before buying for a daily driver.",
  "windows-10-home-official": "Home edition, retail tier, with Microsoft order documentation for an older household PC. Windows 10 is past end of support since October 14, 2025, so buy it for compatibility with existing hardware, not for future updates.",
  "office-2021-pro-plus": "The classic perpetual suite for one PC: Word, Excel, PowerPoint, Outlook, Access and Publisher with no subscription. Office 2021 support ended on October 13, 2026, so it fits a fixed-cost machine that does not need new features, while new purchases should compare Office 2024 and Microsoft 365 first.",
  "office-2019-pro-plus": "The budget perpetual tier for a PC that just needs the classic desktop apps offline. Office 2019 support ended on October 14, 2025, so it suits isolated or legacy setups, and connected daily-use machines should look at a supported release.",
  "office-2021-3pc": "Three separate Office 2021 Professional Plus keys for three PCs, each perpetual and each bound to its own machine. It fits a small office standardizing on the classic suite, with the same October 13, 2026 end-of-support caveat as the single key.",
  "windows-11-pro-5pc": "Five Windows 11 Pro OEM keys for a small team refresh, one key per PC and each tied to its first motherboard. It fits a single deployment round of machines you plan to keep, not a pool of licenses to move between builds.",
  "bundle-win11-office-2021": "One order covering a new PC end to end: Windows 11 Pro OEM for the operating system plus Office 2021 Professional Plus for documents, delivered as two keys. Note the Office half is past its October 13, 2026 support end, so compare the bundle against buying Windows alone plus a supported Office release.",
  "win-11-iot-2024-entry": "Entry tier is set by processor class, not by deployment size: match your CPU against the IoT tier table before ordering. LTSC 2024 gives a fixed-function device a 10-year servicing lifecycle with no feature-update churn.",
  "win-11-iot-2024-value": "Value tier for mid-class processors in POS terminals, medical monitors and industrial HMIs that need BitLocker and enterprise management. Confirm the processor class first, because the tier follows the CPU, not the workload description.",
  "win-11-iot-2024-high-end": "High End tier for high-class processors in advanced automation and imaging devices that need the full Enterprise feature set. The 10-year LTSC lifecycle is the point: the device image stays stable while security updates continue.",
  "win-11-iot-ml-entry": "MultiLanguage Entry for global deployments on entry-class processors, with 30+ display languages in one image. One image across regions simplifies manufacturing, and the tier still follows the processor class of each device.",
  "win-11-iot-ml-value": "MultiLanguage Value for mid-class processors shipping to several regions, with BitLocker and enterprise management in the same multilingual image. Match CPU class to tier before committing a production run.",
  "win-11-iot-ml-high-end": "MultiLanguage High End for high-class processors in global fixed-function products that need full Enterprise features. A single multilingual LTSC image keeps regional variants from multiplying your maintenance load.",
  "win-10-iot-2021-entry": "LTSC 2021 Entry for basic embedded devices on entry-class processors, with Embedded Lockdown and kiosk mode. Choose it when the hardware and application are already validated on the 2021 release and stability beats new features.",
  "win-10-iot-2021-value": "LTSC 2021 Value for mid-class processors in POS and HMI devices that need BitLocker and Unified Write Filter. The tier is a processor-class decision, so verify the CPU before ordering for a fleet.",
  "win-10-iot-2021-high-end": "LTSC 2021 High End for high-class processors in systems that need Device Guard, AppLocker and the full Enterprise set. It suits validated 2021 images that must run unchanged for years.",
  "win-10-iot-2019-entry": "LTSC 2019 Entry for legacy embedded devices already validated on the 2019 release. Buy it to keep an existing product line licensed and identical, not to start a new design.",
  "win-10-iot-2019-value": "LTSC 2019 Value for mid-class processors in established POS and HMI products that need BitLocker and write filtering. New designs should start from LTSC 2024 instead of extending a 2019 image.",
  "win-10-iot-2019-high-end": "LTSC 2019 High End for high-class processors in long-lived systems that cannot revalidate on a newer release. The value is continuity of an approved image, with the 10-year LTSC clock already well advanced.",
  "win-svr-iot-2019": "Server IoT 2019 Standard, 16-core, for embedded server appliances that must match an existing validated platform. Count physical cores first: 16 is the minimum, and additional cores need supplementary licenses, with Server and RDS CALs counted separately where they apply.",
  "win-svr-iot-2022": "Server IoT 2022 Standard, 16-core, for industrial servers and edge gateways that need secured-core security and Azure Arc hybrid management. CALs are not included, so count Server CALs and any RDS CALs alongside the core license.",
  "win-svr-iot-2025": "Server IoT 2025 Standard, 16-core, the current release for new fixed-function server builds. Plan the full stack before ordering: core licenses for the host, Server CALs for access, and RDS CALs if it will host remote sessions.",
  "sql-svr-2019-runtime": "SQL Server 2019 Standard Runtime for an application-bundled database on an embedded or edge device. Runtime licensing is tied to the application scenario, so it is not a general-purpose SQL Server license for ad hoc business databases.",
  "sql-svr-2022-runtime": "SQL Server 2022 Standard Runtime for application-bundled data storage at the edge, with full-text search and intelligent query processing. Confirm the runtime scenario fits your product, because general database workloads need standard SQL Server licensing instead.",
};

for (const [slug, note] of Object.entries(PRODUCT_FIT_NOTES)) {
  const section = { h: "Who this license is for", body: note };
  if (PRODUCT_SEO_SECTIONS[slug]) PRODUCT_SEO_SECTIONS[slug].push(section);
  else PRODUCT_SEO_SECTIONS[slug] = [section];
}
