// Per-SKU purchase-box copy (de-AI batch 2, 2026-12-30). Replaces the single
// shared Total/License/Delivery block that rendered identically on all 30
// product pages. Facts follow products.ts specs and the batch-1 deai copy:
// "-official" = Microsoft Direct OEM with order screenshot, plain Windows =
// OEM by email, IoT/Server/SQL = sticker delivery, Office = perpetual 1 PC.
// No prices in copy (interface price only). The 14-day replace-or-refund
// term is stated here per SKU instead of the old shared refund line.
// `volume` is only set for fleet/B2B-leaning listings; single retail
// Windows/Office listings no longer render the volume banner.

export interface BuyboxCopy {
  buy: string;
  volume?: string;
}

export const BUYBOX_COPY: Record<string, BuyboxCopy> = {
  "windows-11-pro-official": {
    buy: "The figure above covers this one direct-order key; tax, where it applies, is worked out at checkout before you confirm. It binds to a single motherboard, and the delivery email carries both the key and the Microsoft order screenshot. VAT invoices on request. And if activation fails through no fault of yours, the key is replaced or your payment refunded inside 14 days of purchase.",
  },
  "windows-10-pro-official": {
    buy: "Priced above for one PC, with any tax added openly at checkout rather than buried here. This tier is fulfilled as a direct Microsoft order, so the screenshot of that order arrives with the key, which then stays tied to that board. Should the sticker key refuse to activate and the fault is not yours, tell us inside 14 days for a replacement or your money back.",
  },
  "windows-11-home-official": {
    buy: "One machine, one board: the amount shown is for this direct-order Home key alone, taxes calculated at checkout. Your inbox gets the key plus the order screenshot for your records. Should activation refuse through no fault of yours, tell us within 14 days and we replace it or send your money back. Ask if you need a VAT invoice.",
  },
  "windows-10-home-official": {
    buy: "What you see above is the price of this single direct-order licence, before any tax the checkout adds. Delivery is by email with the Microsoft order screenshot attached, and the key belongs to the motherboard it first activates on. Fault on our side within 14 days means a replacement key or a refund, your choice.",
  },
  "windows-11-pro": {
    buy: "This OEM key covers one PC and stays with its motherboard; the price above is for the key itself, tax shown at checkout before payment. We email it once payment clears, typically within ten minutes. If it will not activate and the fault is not yours, we replace or refund within 14 days. VAT invoice available if your accounts team needs one.",
  },
  "windows-10-pro": {
    buy: "A single-PC OEM licence, bound to the board it activates on. The figure at the top excludes any tax, which checkout calculates before you pay. The key lands in your inbox after payment, usually inside ten minutes. Activation trouble that is not your doing, reported within 14 days, earns a replacement or your money back.",
  },
  "windows-11-home": {
    buy: "For one home PC, tied to its motherboard once activated. Price above is the key alone; checkout adds any applicable tax in plain sight. Delivery is by email, typically within ten minutes of confirmed payment. If the key fails to activate through no fault of yours, we sort a replacement or refund inside 14 days of delivery.",
  },
  "windows-10-home": {
    buy: "One OEM key for one machine, and it lives and dies with that motherboard. What is shown above is before tax; the checkout total is the number you approve. We send the key by email, normally within ten minutes. A dead key that is not your fault gets replaced or refunded within 14 days of purchase.",
  },
  "office-2019-pro-plus": {
    buy: "A perpetual licence for a single Windows PC — pay once, no subscription follows. The amount above is before any tax, which checkout itemises. You redeem the key against a Microsoft account, so keep that login safe; reinstalls sign back into it. If redemption or activation fails through no fault of yours, we replace or refund within 14 days of purchase.",
  },
  "office-2021-pro-plus": {
    buy: "One PC, perpetual, no monthly bill trailing behind it. Tax, where due, appears at checkout on top of the figure shown. The key is redeemed to your Microsoft account and the install signs in with that same account, so guard the credentials. Activation failure that is not your fault is covered by replacement or refund within 14 days of delivery.",
  },
  "win-11-iot-2024-entry": {
    buy: "An Entry-tier IoT licence for one fixed-purpose device, delivered on a licence sticker rather than as a loose email key. The price above is per device before tax; checkout shows the full total. Entry tier means no BitLocker — check the tier notes below before ordering a fleet. A sticker key that will not activate through no fault of yours is replaced or refunded within 14 days of ordering.",
    volume: "Rolling out kiosks or fixed-function terminals? Entry tier suits single-purpose boxes — ask for a fleet quote with CSV key records and VAT invoicing.",
  },
  "win-11-iot-2024-value": {
    buy: "Value tier for one IoT device, supplied as a licence sticker. BitLocker is included at this tier; Device Guard and AppLocker are not. The figure above is per device, tax calculated at checkout. Activation trouble that is not your doing, raised within 14 days, is met with a fresh licence or a refund.",
    volume: "POS lanes and retail monitors usually land on Value tier. For five devices or more we quote per project, with a key register your auditors can file.",
  },
  "win-11-iot-2024-high-end": {
    buy: "High End tier, one device, licence sticker delivery. This is the tier with BitLocker plus Device Guard and AppLocker for locked-down industrial or medical kit. Price shown is per device before tax. Activation failure through no fault of yours means we replace the licence or refund you within 14 days from payment.",
    volume: "Building regulated devices where lockdown policy matters? High End fleets get project pricing, PO purchasing and a delivery record per serial number.",
  },
  "win-11-iot-ml-entry": {
    buy: "MultiLanguage Entry tier for one device that must speak more than one display language, delivered on a licence sticker. No BitLocker at Entry level — that starts at Value. The amount above is per device; tax is added at checkout where applicable. If the key will not activate and the blame is not yours, we swap it or refund you inside 14 days of ordering.",
    volume: "Shipping the same kiosk into several language regions? MultiLanguage Entry keeps one image for every market — ask about fleet pricing.",
  },
  "win-11-iot-ml-value": {
    buy: "MultiLanguage Value tier: one device, 30-plus display languages, BitLocker included, licence sticker in the box. Device Guard and AppLocker remain High End territory. Price above is per device before tax. Where activation fails through no fault of yours, a replacement or refund is sorted within 14 days of the order.",
    volume: "Multi-region POS estates standardise on this tier. Five units upward, we quote with VAT invoices and a CSV of every key supplied.",
  },
  "win-11-iot-ml-high-end": {
    buy: "The full MultiLanguage stack for one device — every display language pack, BitLocker, Device Guard and AppLocker — supplied as a licence sticker. The figure shown is per device, tax worked out at checkout. Should the key not activate through no fault of yours, replacement or refund is yours within 14 days, no quibbles.",
    volume: "Global industrial or medical devices that need lockdown and languages together: project quotes, PO terms and per-device records on request.",
  },
  "win-10-iot-2021-entry": {
    buy: "Entry tier on the 2021 LTSC base, for one fixed-purpose device, delivered as a licence sticker. BitLocker is not part of Entry; it arrives at Value. Price above is per device before tax, with the checkout total shown before you pay. A key that simply will not activate, through no fault of yours, gets swapped or refunded inside 14 days from payment.",
    volume: "Still standardising on LTSC 2021 hardware? Entry fleets for basic kiosks get volume quotes with a key register and VAT paperwork.",
  },
  "win-10-iot-2021-value": {
    buy: "Value tier, LTSC 2021, one device, sticker delivery. You get BitLocker here; Device Guard and AppLocker wait at High End. The amount shown covers one device, tax added at checkout where it applies. If activation fails and it is not your fault, expect a replacement licence or your money back within 14 days of checkout.",
    volume: "Retail and signage estates on 2021 hardware: five devices or more qualifies for project pricing and CSV bulk delivery records.",
  },
  "win-10-iot-2021-high-end": {
    buy: "High End on LTSC 2021 for a single device, licence sticker supplied. BitLocker, Device Guard and AppLocker are all in at this tier, aimed at industrial and medical builds. Per-device price above, tax at checkout. If the key will not activate and the fault is not yours, we replace or refund within 14 days of buying.",
    volume: "Locked-down 2021 devices in regulated settings: ask for fleet terms, PO purchasing and delivery records matched to your asset list.",
  },
  "win-10-iot-2019-entry": {
    buy: "Entry tier on the oldest LTSC base we still list, one device, licence sticker delivery. No BitLocker here, and the support clock is the shortest of the IoT range — read the notes below first. Price shown is per device before tax. Should the key fail to activate through no fault of yours, we replace it or return your payment within 14 days of purchase.",
    volume: "Keeping a 2019-based device line alive a little longer? Entry volume quotes include the key register your compliance file needs.",
  },
  "win-10-iot-2019-value": {
    buy: "Value tier, LTSC 2019, one device with sticker delivery and BitLocker included. Device Guard and AppLocker are High End features. The figure above is per device; checkout adds any tax before you commit. Trouble activating that is not your doing, reported inside 14 days, means a replacement sticker or a refund.",
    volume: "POS or monitor fleets pinned to 2019 hardware can still be quoted as a project, with VAT invoices and bulk key records.",
  },
  "win-10-iot-2019-high-end": {
    buy: "High End tier on LTSC 2019: one device, licence sticker, BitLocker plus Device Guard and AppLocker for the strictest lockdown this generation offers. Per-device pricing above, tax calculated at checkout. Refusal to activate through no fault of yours, inside 14 days, earns a replacement licence or your money back.",
    volume: "Industrial or medical kit that cannot leave the 2019 base yet: fleet pricing with PO terms and per-serial delivery records.",
  },
  "win-svr-iot-2025": {
    buy: "Standard edition licensed for 16 cores on one server, supplied as a licence sticker. Client access licences for connecting users and devices are separate and not bundled here. The price above is for the server licence before tax. A server key that will not activate, through no fault of yours, is replaced or refunded inside 14 days of the order.",
    volume: "Commissioning several edge servers on the current release? Multi-server quotes cover core counts, CAL guidance and VAT invoicing in one pass.",
  },
  "win-svr-iot-2022": {
    buy: "One server, 16 cores covered, licence sticker delivery. CALs for the people and devices connecting to it are bought separately — none are included in this listing. Figure shown excludes tax, which checkout adds openly. If activation fails and the fault is not yours, we replace the licence or refund you within 14 days of delivery.",
    volume: "Standardising an appliance line on Server 2022? Ask for project pricing across the fleet, with a licence register for audit time.",
  },
  "win-svr-iot-2019": {
    buy: "The 2019 Standard release for one 16-core server, delivered on a licence sticker, with the shortest support runway of the three Server listings. Connecting users and devices need their own CALs. Price above is before tax. Where the key will not activate through no fault of yours, a replacement or refund follows inside 14 days of purchase.",
    volume: "Matching an existing 2019 estate rather than migrating? Volume quotes keep the paperwork consistent with what you already run.",
  },
  "sql-svr-2019-runtime": {
    buy: "SQL Server 2019 Standard in Runtime form, for one embedded or edge deployment, licence sticker supplied. It still needs a Windows host underneath and client access licensing for whatever connects to it. The amount above is before tax. A Runtime key that fails to activate, through no fault of yours, gets replaced or refunded within 14 days of ordering.",
    volume: "Shipping an appliance with SQL inside? Runtime licensing across a production run is quoted per project, with records per device shipped.",
  },
  "sql-svr-2022-runtime": {
    buy: "Runtime edition of SQL Server 2022 Standard for a single embedded deployment, delivered as a licence sticker. Budget separately for the Windows host and for client access licences. Price shown excludes tax, added at checkout. Activation failure that is not your fault, reported inside 14 days, earns a replacement or your money back.",
    volume: "Building 2022-based appliances at volume? Project quotes align the Runtime licence count with your production schedule and invoicing.",
  },
  "bundle-win11-office-2021": {
    buy: "Two separate keys in one order — Windows 11 Pro OEM for the machine, Office 2021 Pro Plus perpetual for the desk work — both delivered by email after payment, typically within ten minutes. The combined figure above is before tax. If either key will not activate through no fault of yours, we replace that key or refund you within 14 days from payment.",
    volume: "Setting up a small team? Bundle pricing for five desks or more comes with one VAT invoice and a key list per employee machine.",
  },
  "windows-11-pro-5pc": {
    buy: "Five individual Windows 11 Pro OEM keys in a single order, each binding to its own PC's motherboard, delivered by email typically within ten minutes of payment. The pack price above is before tax, shown in full at checkout. Any key that fails to activate through no fault of yours is replaced or refunded within 14 days of the order.",
    volume: "More than five machines to bring onto Pro? Larger packs and mixed Windows/Office rollouts are quoted per project with CSV key delivery.",
  },
  "office-2021-3pc": {
    buy: "Three perpetual Office 2021 Pro Plus keys for three Windows PCs, each redeemed against a Microsoft account you control. Delivery is by email, usually within ten minutes of confirmed payment, and the pack figure above excludes tax. A key that will not redeem or activate through no fault of yours is replaced or refunded within 14 days, no quibbles.",
    volume: "Equipping a whole office rather than three desks? Volume Office quotes include per-seat key records and VAT invoicing for your accounts team.",
  },
};
