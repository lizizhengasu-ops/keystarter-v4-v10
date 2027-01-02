// FAQ data
import { SITE } from "../site-config";

export interface FAQItem { q: string; a: string; }
export const GENERIC_FAQS: FAQItem[] = [
  {q:"How long does delivery take?", a:"Delivery is instant -- your license key is sent via email within minutes after payment confirmation, and in most cases within 10 minutes."},
  {q:"Is this a genuine license?", a:"Yes. All licenses sold on KeyStarter are 100% genuine. OEM keys are sourced from vetted Microsoft partners."},
  {q:"Will I receive a physical disc or USB?", a:"No physical media is included. You will receive a digital license key via email."},
  {q:"Can I use this on multiple computers?", a:"Each license is for one device only."},
  {q:"Do you offer refunds?", a:"We offer refunds within 14 days of purchase if your key was not delivered or is invalid and cannot be replaced. Contact " + SITE.supportEmail + " for activation issues."}
];
export const FAQ_BY_SERIES: Record<string, FAQItem[]> = {
  "win-consumer": [
    {q:"What is the difference between Home and Pro?", a:"Pro includes BitLocker encryption, Remote Desktop, Hyper-V virtualization, Windows Sandbox, and Group Policy management."},
    {q:"Can I upgrade from Home to Pro later?", a:"Yes. You can upgrade at any time via Settings > Activation > Change product key."},
    {q:"Does this include free updates?", a:"Yes. OEM licenses include all security and cumulative updates."},
    {q:"What if I already have Windows installed?", a:"You can simply enter the new product key in Settings > Update & Security > Activation."}
  ],
  "win-official": [
    {q:"What makes the Official version different?", a:"Official versions are sourced directly from Microsoft as retail purchases with order screenshots."},
    {q:"Can I transfer the Official license?", a:"Yes. Official retail licenses can be transferred to a new device."},
    {q:"Does the Official version include Microsoft support?", a:"Yes. Official retail copies include direct Microsoft support eligibility."}
  ],
  "office": [
    {q:"What is the difference between Office 2019 and 2021?", a:"Office 2021 adds improved co-authoring, dynamic arrays in Excel, dark mode, and better performance."},
    {q:"Is this a one-time purchase or a subscription?", a:"This is a one-time purchase (perpetual license) with lifetime activation. No recurring fees."},
    {q:"Can I install on Mac?", a:"No. These versions are for Windows PC only."},
    {q:"What apps are included?", a:"Professional Plus includes Word, Excel, PowerPoint, Outlook, OneNote, Publisher, and Access."}
  ],
  "iot": [
    {q:"What is LTSC?", a:"Long Term Servicing Channel provides 10 years of support with no feature updates -- ideal for medical devices, ATMs, and kiosks."},
    {q:"What is the difference between Entry, Value, and High End?", a:"Entry provides basic IoT lockdown features. Value adds BitLocker encryption. High End includes full Enterprise features."},
    {q:"Can I use this for commercial products?", a:"Yes. Windows IoT Enterprise licenses are designed for commercial embedded and IoT devices."},
    {q:"What is the MultiLanguage version?", a:"MultiLanguage variants support 30+ display languages in a single image for global deployment."}
  ],
  "server": [
    {q:"What is included in a 16-core license?", a:"A 16-core minimum license covers up to 2 physical processors. Additional cores require supplementary licenses."},
    {q:"What is the difference between 2019, 2022, and 2025?", a:"Each release offers improved security and cloud features. 2025 is the latest with AI-powered management."},
    {q:"Can I run this in a virtual machine?", a:"Yes. Windows Server IoT licenses allow running the OS in virtualized environments."}
  ],
  "sql": [
    {q:"What is the Runtime license?", a:"Runtime licenses are designed for IoT and embedded scenarios where SQL Server is bundled with an application."},
    {q:"What is the difference between SQL 2019 and 2022?", a:"SQL 2022 introduces Intelligent Query Processing improvements and Azure-connected features."}
  ]
};

// Site-wide FAQ (also rendered by /faq and emitted as FAQPage JSON-LD)
export const SITE_FAQS: FAQItem[] = [
  {q:"How do I activate my license?", a:"Install the edition that matches your key first — a Pro key will not activate a Home install. Then enter the key in Settings > System > Activation on Windows, or sign in at setup.office.com for Office. The delivery email links the guide for your product."},
  {q:"What licence types do you actually sell?", a:"OEM Windows keys (including Microsoft Direct OEM listings delivered with an order screenshot), perpetual Office 2019/2021 keys for one PC each, and IoT Enterprise and Server/SQL licences for fixed-purpose devices. Retail transferable Windows keys and Microsoft 365 subscriptions are not listed in this catalog. The Licensing page explains the differences."},
  {q:"How long does delivery take?", a:"Keys are emailed after payment, usually within 10 minutes. IoT and Server sticker products ship physically, so those take longer and the timing is confirmed by email. Check spam before writing to us — key emails land there more often than anyone likes."},
  {q:"What if the key does not activate?", a:"Send the error code and a screenshot. Most failures are an edition mismatch with a known fix; if the key itself is invalid, duplicate or already used and we cannot replace it, the purchase is refunded within the 14-day window in the Refund Policy."},
  {q:"Do you offer volume pricing?", a:"Quotes start at 5 keys and are priced per order by product mix and quantity — there is no published table. Send seat count and editions through the B2B form and the written quote comes back within 24 hours."},
  {q:"Where is support based?", a:"Shenzhen, China (GMT+8). Email replies land within 24 hours; WhatsApp is open for business quotes. Licence keys are delivered by email, so your country matters less than your Windows edition and language."},
  {q:"What payment methods do you accept?", a:"PayPal and Stripe at checkout. Larger business orders can pay by wire transfer against a written quote, and PO-based purchasing is supported."}
];

// B2B / enterprise FAQ (also rendered by /b2b and emitted as FAQPage JSON-LD)
export const B2B_FAQS: FAQItem[] = [
  {q:"What is the minimum order for volume pricing?", a:"Quotes start at 5 keys. Pricing is per order — product mix matters as much as quantity, so a mixed order is quoted on its actual contents rather than a generic tier table. Written quote within 24 hours."},
  {q:"Do you provide invoices and purchase orders?", a:"Every business order includes an invoice, PO-based purchasing is supported, and wire transfer is available for orders above 20 keys."},
  {q:"Which license types fit business deployment?", a:"Match the licence to how the machine lives. Fixed-function devices take IoT Enterprise LTSC. Team desktops that keep their motherboards take OEM. Seats that must move between machines need Retail or a Volume agreement, which this catalog does not list — the quote will say so rather than sell you the wrong type."},
  {q:"How does key delivery work for large orders?", a:"By email as a formatted list after payment, with CSV export on request for provisioning tools. Sticker products (IoT/Server) ship physically and are confirmed separately."},
  {q:"Can these licenses be used for client and customer deployments?", a:"Within each licence type\u2019s rules. OEM keys suit new builds, refurbs and fixed-function devices you administer, and each binds to the first machine it activates on. If your estate reshuffles machines often, OEM is the wrong tool — describe the fleet in the quote form and we will map seats to types before pricing."},
  {q:"What paperwork comes with a B2B order?", a:"An invoice and a delivery record listing the keys supplied. Keep both with your licence file; if a reviewer asks what a seat is running, those two documents answer it. They do not convert OEM keys into a Volume agreement."}
];

// Reseller programme FAQ (2026-12-29). No public discount/commission figures:
// trade pricing is confirmed after approval, per product line and volume.
export const RESELLER_FAQS: FAQItem[] = [
  {q:"How do I get reseller (trade) pricing?", a:"Apply with your company details, country, sales channel and expected monthly volume. Applications are reviewed individually; approved resellers receive a wholesale price list for the lines and volumes they applied for. We reply within 24 hours."},
  {q:"Is there a minimum order or monthly volume?", a:"No published minimum to apply. Volume pricing starts from 5 keys, and your expected monthly volume is part of how trade pricing is quoted — tell us your realistic volume and we price against it."},
  {q:"Can I set my own resale prices?", a:"Yes. You buy at trade pricing and sell at prices you set for your market, in line with Microsoft's licence terms for each product."},
  {q:"How are keys delivered?", a:"By email, typically within 10 minutes of payment for standard orders. Bulk orders can be supplied as a formatted key list with CSV export for automated provisioning."},
  {q:"Do orders include an invoice?", a:"Yes, an invoice and a delivery record with every order. PO purchasing is supported; larger orders can pay by wire."},
  {q:"What happens if a key fails to activate for my customer?", a:"Our standard policy applies: replaced free of charge or refunded within 14 days when the failure is through no fault of the buyer. Activation guides and our support team are available for escalation."},
  {q:"Is there a partner agreement?", a:"Terms are confirmed in writing before your first order: pricing, delivery format and the licence limits for each SKU."},
  {q:"Are there geographic restrictions?", a:"Tell us your market in the application; where a product carries a regional limitation it is stated before you order."},
  {q:"How is this different from B2B volume licensing?", a:"B2B is for licences your own team uses. The reseller programme is for licences you sell on to your customers, with trade pricing quoted against your monthly volume."}
];
