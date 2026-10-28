// Per-slug SEO content sections + H1 overrides for product pages.
// Keyword families per docs/knowledge-base/03-seo/keyword-optimization-plan-20260915.md:
//   regular SKUs = OEM/buy family, -official SKUs = retail/genuine/official family
//   (anti-cannibalization split, playbook problem N).
// Bodies are HTML strings (internal links styled purple to match site voice).

export const SEO_H1_OVERRIDES: Record<string, string> = {
  "windows-11-pro-official": "Windows 11 Pro Official Key (Genuine Retail)",
};

export const PRODUCT_SEO_SECTIONS: Record<string, { h: string; body: string }[]> = {
  "windows-11-pro": [
    {
      h: "Windows 11 Pro OEM vs Retail: Which One Fits You?",
      body: 'An OEM Windows 11 Pro key activates one PC and stays tied to its motherboard, which makes it the cost-effective pick for the machine you keep. A retail key can move to a new PC later and comes with Microsoft direct-order proof — see the <a href="/product/windows-11-pro-official" class="text-[#6d28d9] font-semibold">Windows 11 Pro Official (retail) edition</a> if you rebuild or resell PCs. Both unlock the identical Pro feature set: BitLocker, Remote Desktop host, Hyper-V and Group Policy. Still weighing the move up from Home? The <a href="/guide/upgrade-windows-home-to-pro" class="text-[#6d28d9] font-semibold">Home to Pro upgrade guide</a> walks the whole path.',
    },
    {
      h: "How to Activate Your Windows 11 Pro Key",
      body: 'After checkout the key arrives by email within minutes. Open Settings > System > Activation > Change product key, enter the 25-character key and restart — Windows upgrades and activates in place, keeping your files and apps. The full walkthrough lives in our <a href="/blog/how-to-activate-windows-11" class="text-[#6d28d9] font-semibold">Windows 11 activation guide</a>, and if you are moving up from Home, the <a href="/guide/upgrade-windows-home-to-pro" class="text-[#6d28d9] font-semibold">Home to Pro upgrade guide</a> covers the edition switch plus fixes for errors 0xc004f050 and 0xc004f069.',
    },
  ],
  "windows-11-pro-official": [
    {
      h: "What Makes This the Official Edition?",
      body: 'This tier is fulfilled as a Microsoft direct order: the key is sourced through official channel stock, and every order includes order documentation plus an activation screenshot so compliance teams can verify provenance. It activates as a genuine retail license — the right choice for business fleets, audits and managed devices — with the same instant email delivery and 14-day money-back guarantee as every KeyStarter order.',
    },
    {
      h: "Retail vs OEM: Transfer and Support Compared",
      body: 'A retail license is not tied to hardware: when you retire a PC you deactivate and move the key to the next machine, which matters across refresh cycles. An OEM key costs less but remains with the first motherboard. Support differs too — retail is the compliance-friendly option for managed environments. Buying for a single keep-forever PC? The <a href="/product/windows-11-pro" class="text-[#6d28d9] font-semibold">standard Windows 11 Pro OEM edition</a> is the budget pick; choose this official retail tier when transferability and documentation count.',
    },
  ],
  "office-2019-pro-plus": [
    {
      h: "Office 2019 Product Key vs License Key: What You Get",
      body: 'The terms get used interchangeably, and in practice one purchase gives you both: a 25-character product key (the XXXXX-XXXXX-XXXXX-XXXXX-XXXXX string you enter during setup) and the perpetual license it represents — Word, Excel, PowerPoint, Outlook, Access and Publisher on one PC, with no subscription and no expiry. Your key and order email are the license record; keep them and you can reinstall on the same machine any time.',
    },
    {
      h: "How to Activate Office 2019 Professional Plus (Step-by-Step)",
      body: 'Install Office 2019, open any app (Word is easiest), then enter your product key when prompted — activation completes online in seconds. If Office came preinstalled and shows an activation banner instead, use File > Account > Enter Product Key. The full troubleshooting path for unlicensed-product banners lives in our <a href="/guide/activate-office-2019" class="text-[#6d28d9] font-semibold">Office activation guide</a>, and activation support is included with every KeyStarter order.',
    },
    {
      h: "Office 2019 vs Microsoft 365: Which Is Right for You?",
      body: 'Office 2019 is a one-time purchase that never expires on the PC it activates; Microsoft 365 is a subscription that adds ongoing feature updates and cloud storage. Pick 2019 when you want a fixed cost and the classic desktop apps; pick Microsoft 365 when you need multi-device coverage. Comparing against the current perpetual release? <a href="/product/office-2021-pro-plus" class="text-[#6d28d9] font-semibold">Office 2021 Professional Plus</a> keeps the same one-time model with a longer support runway.',
    },
    {
      h: "Does Office 2019 Work on Windows 10 and 11?",
      body: 'Yes — Office 2019 Professional Plus installs and activates on both Windows 10 and Windows 11, including PCs still running Windows 10 after its October 2025 end of support: that deadline applies to Windows itself, not to Office. Upgrading the OS alongside Office? A <a href="/product/windows-10-pro" class="text-[#6d28d9] font-semibold">Windows 10 Pro key</a> unlocks BitLocker, Remote Desktop host and domain join on the same machine.',
    },
  ],
  "office-2021-pro-plus": [
    {
      h: "Office 2021 Product Key vs License Key: What You Get",
      body: 'One purchase, two things: the 25-character product key (XXXXX-XXXXX-XXXXX-XXXXX-XXXXX) you enter during setup, and the perpetual license behind it — Word, Excel, PowerPoint, Outlook, Access and Publisher on one PC, no subscription, no expiry. Office 2021 is the current perpetual release, so it carries the longest support runway of the one-time editions. Your key and order email are the license record; keep them and you can reinstall on the same machine any time.',
    },
    {
      h: "How to Activate Office 2021 Professional Plus (Step-by-Step)",
      body: 'Install Office 2021, open any app (Word is fastest), then enter your product key when prompted — activation completes online in seconds and the subscription-style sign-in is optional for this edition. If an activation banner appears after a hardware change, File > Account > Enter Product Key re-seats the license. The full troubleshooting path lives in our <a href="/guide/activate-office-2021" class="text-[#6d28d9] font-semibold">Office 2021 activation guide</a>, and activation support is included with every KeyStarter order.',
    },
    {
      h: "Office 2021 vs Microsoft 365 vs 2019: Which Is Right for You?",
      body: 'Office 2021 is the one-time purchase with the longest support runway; Microsoft 365 is the subscription that trades a recurring cost for continuous feature updates and multi-device coverage; <a href="/product/office-2019-pro-plus" class="text-[#6d28d9] font-semibold">Office 2019</a> remains the budget tier for machines that just need the classics. For a new purchase on a PC you plan to keep, 2021 is the default recommendation — same classic apps, fixed cost, no clock ticking on support. For how the editions line up against the subscription, see our <a href="/blog/office-2026-vs-microsoft-365" class="text-[#6d28d9] font-semibold">Office vs Microsoft 365 comparison</a>.',
    },
    {
      h: "Does Office 2021 Work on Windows 10 and 11?",
      body: 'Yes — Office 2021 Professional Plus installs and activates on both Windows 10 and Windows 11, and it keeps working on PCs still running Windows 10 after its October 2025 end of support: that deadline applies to Windows itself, not to Office. Pairing it with a Pro edition adds BitLocker, Remote Desktop host and domain join to the same machine — see our <a href="/product/windows-11-pro" class="text-[#6d28d9] font-semibold">Windows 11 Pro key</a> if you are upgrading the OS alongside Office.',
    },
  ],
  "win-11-iot-2024-entry": [
    {
      h: "Windows 11 IoT Enterprise LTSC 2024 Price & Buying Guide",
      body: 'The price of this Windows 11 IoT Enterprise LTSC 2024 Entry key is shown live at the top of this page and confirmed again at checkout — one per-device OEM license, no subscription and no renewals across the full 10-year LTSC support lifecycle. Add it to your cart or use Buy Now and the key arrives by email within minutes, with activation support and the same money-back guarantee as every KeyStarter order. Want the full context before you order? The <a href="/blog/windows-iot-enterprise-vs-windows-11-pro" class="text-[#6d28d9] font-semibold">Windows 11 IoT Enterprise LTSC price &amp; buying guide</a> inside our IoT Enterprise vs Windows 11 Pro comparison covers licensing, servicing and which tier fits your device, and the <a href="/blog/how-to-install-windows-11-iot-ltsc-2024" class="text-[#6d28d9] font-semibold">Windows 11 IoT LTSC 2024 install guide</a> walks installation and activation step by step.',
    },
  ],
};
